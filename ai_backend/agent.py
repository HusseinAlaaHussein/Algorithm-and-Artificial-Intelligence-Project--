# """Goal-Based Problem-Solving Agent for AI Food Rescue.

# The agent follows the cycle taught in AI Lecture 4:

#     percept -> update state -> formulate goal -> formulate problem
#             -> search -> evaluate result -> select action

# It is NOT a trained model. It reuses the deterministic scoring rules in
# ``recommendation.py`` and the route distances that the browser already computed
# with the C++ Dijkstra WebAssembly module. The agent only *plans*: it never
# writes to Supabase and never submits a donation request.
# """
# Hussein Alaa
from __future__ import annotations

import math
import heapq
from dataclasses import dataclass, field
from datetime import datetime, timezone
from types import SimpleNamespace
from typing import Any

from recommendation import _score, _utc

AGENT_NAME = "food_rescue_goal_based_agent"
AGENT_VERSION = "1.1"
METHOD = "greedy_best_first_search_v1"
NOTICE = "نقاط التوافق ترتيب إرشادي وليست نسبة احتمال النجاح."
ROUTE_DISCLAIMER = (
    "المسافات تعليمية تقريبية على شبكة قنا، وليست توجيهًا ملاحيًا مباشرًا."
)

# The four actions the agent function can finally return.
PRESENT = "present_recommendations"
ASK_INFO = "ask_for_more_information"
NO_DONATIONS = "no_feasible_donations"
ASK_CONFIRM = "ask_user_for_confirmation"

# Candidate life-cycle used by the transition model.
PENDING, VALID, REJECTED, ROUTED, SCORED, RANKED = (
    "pending", "validated", "rejected", "routed", "scored", "ranked",
)

# The full action set A of the formulated problem (internal + final).
AVAILABLE_ACTIONS = [
    "refresh_donation_information",
    "validate_donation_eligibility",
    "use_available_route",
    "evaluate_donation_suitability",
    "rank_donation_choices",
    PRESENT,
    ASK_CONFIRM,
    NO_DONATIONS,
    ASK_INFO,
]
# --------------------------------------------------------------

# --------------------------------------------------------------------------
# State
# --------------------------------------------------------------------------
@dataclass
class Candidate:
    """One donation as it moves through the transition model."""

    raw: dict
    donation_id: str
    status: str = PENDING
    rejection: str | None = None
    donation: Any = None          # normalised view used by the scoring rules
    route_note: str = ""
    score: int | None = None
    reasons: list[str] = field(default_factory=list)
    hours_left: float | None = None


@dataclass
class AgentState:
    """Internal state s of the agent (the initial state is built from a percept)."""

    now: datetime
    charity: dict
    need: Any | None
    need_errors: list[str]
    limit: int
    candidates: list[Candidate]
    selected_donation_id: str | None
    percept_errors: list[str]
    trace: list[str] = field(default_factory=list)

    def summary(self) -> dict:
        counts: dict[str, int] = {}
        for c in self.candidates:
            counts[c.status] = counts.get(c.status, 0) + 1
        return {
            "timestamp_utc": self.now.isoformat(),
            "charity": {
                "id": self.charity.get("id"),
                "name": self.charity.get("name"),
                "has_saved_location": bool(self.charity.get("has_saved_location")),
            },
            "need": (
                None
                if self.need is None
                else {
                    "category": self.need.category,
                    "quantity": self.need.quantity,
                    "unit": self.need.unit,
                    "priority": self.need.priority,
                }
            ),
            "donations_received": len(self.candidates),
            "candidate_status_counts": counts,
            "routes_available": sum(
                1
                for c in self.candidates
                if c.donation is not None and c.donation.distance_km is not None
            ),
        }


# --------------------------------------------------------------------------
# Small validation helpers (never raise on bad data, never invent values)
# --------------------------------------------------------------------------
def _text(value: Any) -> str:
    return value.strip() if isinstance(value, str) else ""


def _number(value: Any) -> float | None:
    if isinstance(value, bool) or value is None:
        return None
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    return number if math.isfinite(number) else None


def _parse_datetime(value: Any) -> datetime | None:
    if isinstance(value, datetime):
        return _utc(value)
    if not isinstance(value, str) or not value.strip():
        return None
    text = value.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        return _utc(datetime.fromisoformat(text))
    except ValueError:
        return None


def _valid_coordinates(lat: Any, lng: Any) -> bool:
    la, lo = _number(lat), _number(lng)
    return la is not None and lo is not None and -90 <= la <= 90 and -180 <= lo <= 180


def _as_dict(value: Any) -> dict:
    if isinstance(value, dict):
        return value
    if hasattr(value, "model_dump"):
        return value.model_dump()
    return {}


# --------------------------------------------------------------------------
# The agent
# --------------------------------------------------------------------------
class FoodRescueAgent:
    """Goal-based problem-solving agent. Stateless between calls by design."""

    # ---- 1. percept -> state -------------------------------------------
    def update_state(self, percept: dict, now: datetime | None = None) -> AgentState:
        errors: list[str] = []
        if not isinstance(percept, dict):
            percept, errors = {}, ["الإدخال ليس كائنًا صالحًا."]

        timestamp = _parse_datetime(percept.get("timestamp")) if percept.get("timestamp") else None
        now = _utc(now) if now is not None else (timestamp or datetime.now(timezone.utc))

        charity = _as_dict(percept.get("charity"))
        need_raw = _as_dict(percept.get("need"))
        need, need_errors = self._build_need(need_raw)

        donations = percept.get("donations")
        if donations is None:
            donations = []
        if not isinstance(donations, list):
            errors.append("قائمة التبرعات غير صالحة.")
            donations = []

        limit = percept.get("limit", 5)
        limit = limit if isinstance(limit, int) and not isinstance(limit, bool) and 1 <= limit <= 20 else 5

        selected = percept.get("selected_donation_id")
        selected = str(selected) if selected not in (None, "") else None

        candidates = [
            Candidate(raw=_as_dict(item), donation_id=str(_as_dict(item).get("id", "")))
            for item in donations
        ]
        state = AgentState(
            now=now, charity=charity, need=need, need_errors=need_errors, limit=limit,
            candidates=candidates, selected_donation_id=selected, percept_errors=errors,
        )
        state.trace.append(f"update_state: استلم {len(candidates)} تبرعًا.")
        return state

    @staticmethod
    def _build_need(raw: dict) -> tuple[Any | None, list[str]]:
        errors: list[str] = []
        category, unit = _text(raw.get("category")), _text(raw.get("unit"))
        quantity = _number(raw.get("quantity"))
        priority = raw.get("priority", 3)
        if not category:
            errors.append("نوع الطعام مطلوب.")
        if not unit:
            errors.append("وحدة القياس مطلوبة.")
        if quantity is None or quantity <= 0:
            errors.append("الكمية المطلوبة يجب أن تكون رقمًا أكبر من صفر.")
        pr = _number(priority)
        if pr is None or int(pr) != pr or not 1 <= pr <= 5:
            errors.append("أولوية الاحتياج يجب أن تكون من 1 إلى 5.")
        if errors:
            return None, errors
        return SimpleNamespace(category=category, quantity=quantity, unit=unit, priority=int(pr)), []

    # ---- 2. goal formulation -------------------------------------------
    def formulate_goal(self, state: AgentState) -> dict:
        if state.need is None:
            return {
                "description": "استكمال بيانات احتياج الجمعية قبل البحث عن تبرع.",
                "is_achievable": False,
                "success_condition": "احتياج صالح (نوع، كمية، وحدة، أولوية).",
            }
        n = state.need
        return {
            "description": (
                f"إيجاد وترتيب أنسب التبرعات المتاحة لاحتياج الجمعية: "
                f"{n.quantity:g} {n.unit} من «{n.category}» بأولوية {n.priority} من 5."
            ),
            "is_achievable": True,
            "success_condition": (
                "وجود تبرع واحد على الأقل: متاح، غير منتهٍ، يطابق نوع الطعام والوحدة، "
                "وتم تقييمه وترتيبه."
            ),
        }

    # ---- 3. problem formulation (the five components) ------------------
    def formulate_problem(self, state: AgentState, goal: dict) -> dict:
        return {
            "name": "اختيار أنسب تبرع لاحتياج الجمعية",
            "initial_state": state.summary(),
            "actions": AVAILABLE_ACTIONS,
            "transition_model": (
                "كل تبرع ينتقل: pending → validated | rejected → routed → scored → ranked. "
                "التخطيط الداخلي لا يغيّر قاعدة البيانات."
            ),
            "goal_test": goal["success_condition"],
            "path_cost": {
                "route_subproblem": "مسافة الطريق بالمتر من خوارزمية Dijkstra (C++/WebAssembly).",
                "candidate_ranking": "درجة التوافق من 100 (ليست مسافة وليست احتمال نجاح).",
            },
            "route_subproblem": {
                "state": "عقدة في شبكة الطرق",
                "initial_state": "عقدة استلام التبرع",
                "actions": "التحرك عبر طريق متصل",
                "transition_model": "الانتقال من العقدة الحالية إلى عقدة مجاورة",
                "goal_test": "الوصول إلى عقدة الجمعية",
                "path_cost": "إجمالي مسافة الطريق بالمتر",
                "solved_by": "C++ Dijkstra عبر WebAssembly في المتصفح (findShortestRoute)",
            },
        }

    # ---- 4. search: Greedy Best-First Search over donations ------------
    def search(self, state: AgentState) -> list[Candidate]:
        if state.need is None:
            return []
        # OPEN is a min-priority queue. The heuristic is h(n) = 100 - score.
        # Extra tuple fields preserve the existing expiry/distance tie-breaks.
        open_queue: list[tuple[float, float, float, int, Candidate]] = []
        closed: set[str] = set()
        for order, candidate in enumerate(state.candidates):
            self._validate(candidate, state)          # pending -> validated | rejected
            if candidate.status == VALID:
                self._consider_route(candidate)        # validated -> routed
                self._evaluate(candidate, state)       # routed -> scored
                heuristic = 100 - candidate.score
                distance = (float("inf") if candidate.donation.distance_km is None
                            else candidate.donation.distance_km)
                heapq.heappush(open_queue, (
                    heuristic, candidate.hours_left, distance,
                    order, candidate,
                ))

        ranked: list[Candidate] = []
        while open_queue:
            _, _, _, _, candidate = heapq.heappop(open_queue)
            # CLOSED prevents the same donation state from being expanded twice.
            if candidate.donation_id in closed:
                continue
            closed.add(candidate.donation_id)
            candidate.status = RANKED
            ranked.append(candidate)
        state.trace.append(
            f"GBFS: {len(ranked)} مرشحًا صالحًا من {len(state.candidates)}؛ OPEN empty, CLOSED {len(closed)}."
        )
        return ranked

    def _reject(self, c: Candidate, reason: str) -> None:
        c.status, c.rejection = REJECTED, reason

    def _validate(self, c: Candidate, state: AgentState) -> None:
        raw, need = c.raw, state.need
        title = _text(raw.get("title"))
        category, unit = _text(raw.get("category")), _text(raw.get("unit"))
        quantity = _number(raw.get("quantity"))
        expires = _parse_datetime(raw.get("expires_at"))
        status = _text(raw.get("status")) or "available"

        if not c.donation_id:
            return self._reject(c, "التبرع بلا معرّف.")
        if status != "available":
            return self._reject(c, "التبرع غير متاح (محجوز أو غير معتمد).")
        if quantity is None or quantity <= 0:
            return self._reject(c, "كمية التبرع غير صالحة.")
        if not category or not unit or not title:
            return self._reject(c, "بيانات التبرع ناقصة (العنوان أو النوع أو الوحدة).")
        if expires is None:
            return self._reject(c, "موعد انتهاء التبرع مفقود أو غير صالح.")
        if expires <= state.now:
            return self._reject(c, "التبرع منتهي الصلاحية.")
        if category != need.category:
            return self._reject(c, "نوع الطعام لا يطابق احتياج الجمعية.")
        if unit != need.unit:
            return self._reject(c, "وحدة القياس لا تطابق الاحتياج؛ لا تُقارن وحدات مختلفة.")

        distance = _number(raw.get("distance_km"))
        c.donation = SimpleNamespace(
            id=c.donation_id, title=title, category=category, unit=unit,
            quantity=quantity, expires_at=expires, public_id=raw.get("public_id"),
            distance_km=distance if distance is not None and distance >= 0 else None,
        )
        c.status = VALID

    def _consider_route(self, c: Candidate) -> None:
        """Use the Dijkstra distance sent by the browser; never invent one."""
        raw = c.raw
        if c.donation.distance_km is not None:
            c.route_note = "مسافة Dijkstra متاحة وتدخل في الترتيب."
        elif raw.get("distance_km") is not None:
            c.route_note = "المسافة المرسلة غير صالحة، لذلك لم تدخل في الترتيب."
        elif not _valid_coordinates(raw.get("pickup_latitude"), raw.get("pickup_longitude")) and (
            raw.get("pickup_latitude") is not None or raw.get("pickup_longitude") is not None
        ):
            c.route_note = "إحداثيات الاستلام غير صالحة، لذلك لا توجد مسافة."
        else:
            c.route_note = "لا توجد مسافة مسار لهذا التبرع."
        c.status = ROUTED

    def _evaluate(self, c: Candidate, state: AgentState) -> None:
        result = _score(c.donation, state.need, state.now)  # existing 35/25/20/15/5 rules
        c.score, c.reasons, c.hours_left = result["score"], result["reasons"], result["hours_left"]
        c.status = SCORED

    # ---- 5. evaluate result (goal test) --------------------------------
    @staticmethod
    def goal_test(ranked: list[Candidate]) -> bool:
        return len(ranked) > 0

    # ---- 6. action selection -------------------------------------------
    def select_action(self, state: AgentState, ranked: list[Candidate]) -> tuple[str, str]:
        if state.need is None:
            return ASK_INFO, "بيانات الاحتياج ناقصة أو غير صالحة: " + " ".join(state.need_errors)
        if state.percept_errors:
            return ASK_INFO, " ".join(state.percept_errors)
        if not self.goal_test(ranked):
            if not state.candidates:
                return NO_DONATIONS, "لا توجد تبرعات متاحة حاليًا."
            return NO_DONATIONS, "لا توجد تبرعات متاحة تطابق نوع الطعام ووحدته وغير منتهية."
        if state.selected_donation_id is not None:
            if any(c.donation_id == state.selected_donation_id for c in ranked):
                return ASK_CONFIRM, "هل تؤكد طلب هذا التبرع؟ لن يُرسل أي طلب قبل ضغطك على زر التأكيد."
            return PRESENT, "التبرع المختار لم يعد مناسبًا أو متاحًا؛ هذه أحدث التوصيات."
        return PRESENT, "تم ترتيب التبرعات المطابقة للاحتياج. اختر تبرعًا ثم أكّد الطلب بنفسك."

    # ---- the agent function --------------------------------------------
    def run(self, percept: dict, now: datetime | None = None) -> dict:
        state = self.update_state(percept, now)
        goal = self.formulate_goal(state)
        problem = self.formulate_problem(state, goal)
        ranked = self.search(state)
        goal_reached = self.goal_test(ranked)
        action, message = self.select_action(state, ranked)

        recommendations = [
            {
                "rank": i + 1,
                "donation_id": c.donation_id,
                "public_id": c.donation.public_id,
                "title": c.donation.title,
                "category": c.donation.category,
                "quantity": c.donation.quantity,
                "unit": c.donation.unit,
                "expires_at": c.donation.expires_at.isoformat(),
                "distance_km": c.donation.distance_km,
                "score": c.score,
                "reasons": c.reasons,
                "route_note": c.route_note,
                "hours_until_expiry": round(c.hours_left, 1),
            }
            for i, c in enumerate(ranked[: state.limit])
        ]
        rejected = [
            {"donation_id": c.donation_id, "title": _text(c.raw.get("title")), "reason": c.rejection}
            for c in state.candidates
            if c.status == REJECTED
        ]
        return {
            "agent": AGENT_NAME,
            "agent_version": AGENT_VERSION,
            "method": METHOD,
            "uses_machine_learning": False,
            "notice": NOTICE,
            "route_disclaimer": ROUTE_DISCLAIMER,
            "state_summary": state.summary(),
            "goal": goal,
            "problem": problem,
            "search_strategy": (
                "Greedy Best-First Search: يفحص الصلاحية والدرجة، ثم يضيف كل مرشح صالح إلى OPEN "
                "بأولوية h(n)=100-score؛ يسحب الأقل قيمة أولاً وينقله إلى CLOSED. عند التعادل "
                "يُفضّل الأقرب انتهاءً ثم الأقرب مسافةً. Dijkstra يبقى لحساب مسافة الطريق في المتصفح."
            ),
            "goal_reached": goal_reached,
            "selected_action": action,
            "requires_user_confirmation": bool(recommendations),
            "writes_to_database": False,
            "selected_donation_id": state.selected_donation_id if action == ASK_CONFIRM else None,
            "message": message,
            "recommendations": recommendations,
            "rejected_donations": rejected,
            "trace": state.trace,
        }


_AGENT = FoodRescueAgent()


def agent_function(percept: dict, now: datetime | None = None) -> dict:
    """Agent Function: maps a percept to an action (with explanation)."""
    return _AGENT.run(percept, now)
