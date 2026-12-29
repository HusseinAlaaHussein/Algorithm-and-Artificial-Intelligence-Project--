"""Automated tests for the goal-based agent. Run from ai_backend:

    python -m unittest discover -s tests -v
"""

import copy
import pathlib
import sys
import unittest
from datetime import datetime, timedelta, timezone

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[1]))

import agent as agent_module  # noqa: E402
from agent import FoodRescueAgent, agent_function  # noqa: E402

NOW = datetime(2026, 12, 8, 10, 0, tzinfo=timezone.utc)


def iso(hours):
    return (NOW + timedelta(hours=hours)).isoformat()


def donation(id="D1", **kw):
    base = {
        "id": id, "title": "وجبات دجاج", "category": "وجبات جاهزة", "quantity": 20,
        "unit": "وجبة", "expires_at": iso(5), "status": "available", "distance_km": 3.0,
    }
    base.update(kw)
    return base


def percept(donations=None, **kw):
    base = {
        "charity": {"id": "C1", "name": "جمعية", "has_saved_location": True},
        "need": {"category": "وجبات جاهزة", "quantity": 20, "unit": "وجبة", "priority": 5},
        "donations": [donation()] if donations is None else donations,
        "limit": 5,
    }
    base.update(kw)
    return base


def run(p):
    return agent_function(p, now=NOW)


class AgentFunctionTests(unittest.TestCase):
    def test_gbfs_picks_lowest_heuristic_from_open(self):
        # Exact quantity and a closer expiry produce a higher score, hence lower h(n).
        choices = [
            donation("LOW", quantity=5, expires_at=iso(30), distance_km=1),
            donation("BEST", quantity=20, expires_at=iso(1), distance_km=4),
            donation("MID", quantity=10, expires_at=iso(30), distance_km=1),
        ]
        result = run(percept(choices))
        self.assertEqual(
            [item["donation_id"] for item in result["recommendations"]],
            ["BEST", "MID", "LOW"],
        )
        self.assertEqual(result["method"], "greedy_best_first_search_v1")
        self.assertIn("h(n)=100-score", result["search_strategy"])

    def test_gbfs_rejects_expired_and_category_mismatch(self):
        result = run(percept([
            donation("EXPIRED", expires_at=iso(-1)),
            donation("WRONG", category="مخبوزات"),
            donation("VALID"),
        ]))
        self.assertEqual([item["donation_id"] for item in result["recommendations"]], ["VALID"])
        self.assertEqual({item["donation_id"] for item in result["rejected_donations"]},
                         {"EXPIRED", "WRONG"})

    def test_gbfs_open_empties_when_no_candidate_is_valid(self):
        result = run(percept([donation("WRONG", unit="كيلو")]))
        self.assertEqual(result["selected_action"], "no_feasible_donations")
        self.assertEqual(result["recommendations"], [])

    def test_agent_function_returns_structured_result(self):
        r = run(percept())
        for key in ("agent", "state_summary", "goal", "problem", "search_strategy",
                    "selected_action", "recommendations", "message", "notice"):
            self.assertIn(key, r)
        self.assertFalse(r["uses_machine_learning"])

    def test_state_updating(self):
        state = FoodRescueAgent().update_state(percept([donation("A"), donation("B")]), NOW)
        self.assertEqual(len(state.candidates), 2)
        self.assertEqual(state.need.quantity, 20)
        self.assertEqual(state.now, NOW)
        self.assertEqual(state.summary()["donations_received"], 2)

    def test_goal_formulation(self):
        a = FoodRescueAgent()
        goal = a.formulate_goal(a.update_state(percept(), NOW))
        self.assertTrue(goal["is_achievable"])
        self.assertIn("وجبات جاهزة", goal["description"])
        bad = a.formulate_goal(a.update_state(percept(need={}), NOW))
        self.assertFalse(bad["is_achievable"])

    def test_problem_formulation_has_five_components(self):
        a = FoodRescueAgent()
        s = a.update_state(percept(), NOW)
        problem = a.formulate_problem(s, a.formulate_goal(s))
        for key in ("initial_state", "actions", "transition_model", "goal_test", "path_cost"):
            self.assertTrue(problem[key])
        self.assertIn("route_subproblem", problem)
        self.assertIn("ask_user_for_confirmation", problem["actions"])

    def test_goal_test(self):
        a = FoodRescueAgent()
        s = a.update_state(percept(), NOW)
        self.assertTrue(a.goal_test(a.search(s)))
        s2 = a.update_state(percept([]), NOW)
        self.assertFalse(a.goal_test(a.search(s2)))

    def test_transition_model_statuses(self):
        a = FoodRescueAgent()
        s = a.update_state(percept([donation("OK"), donation("EXP", expires_at=iso(-1))]), NOW)
        a.search(s)
        by_id = {c.donation_id: c.status for c in s.candidates}
        self.assertEqual(by_id["OK"], "ranked")
        self.assertEqual(by_id["EXP"], "rejected")

    def test_valid_recommendation_and_action(self):
        r = run(percept())
        self.assertEqual(r["selected_action"], "present_recommendations")
        self.assertTrue(r["goal_reached"])
        self.assertEqual(r["recommendations"][0]["donation_id"], "D1")
        self.assertTrue(r["recommendations"][0]["reasons"])
        self.assertTrue(r["requires_user_confirmation"])

    def test_no_suitable_donations(self):
        r = run(percept([donation(category="مخبوزات", unit="قطعة")]))
        self.assertEqual(r["selected_action"], "no_feasible_donations")
        self.assertEqual(r["recommendations"], [])
        self.assertFalse(r["goal_reached"])
        self.assertTrue(r["message"])

    def test_empty_donation_list(self):
        r = run(percept([]))
        self.assertEqual(r["selected_action"], "no_feasible_donations")

    def test_expired_donation_rejected_with_reason(self):
        r = run(percept([donation(expires_at=iso(-0.5))]))
        self.assertEqual(r["recommendations"], [])
        self.assertIn("منتهي", r["rejected_donations"][0]["reason"])

    def test_missing_or_invalid_expiry(self):
        r = run(percept([donation("A", expires_at=None), donation("B", expires_at="not-a-date")]))
        self.assertEqual(r["selected_action"], "no_feasible_donations")
        self.assertEqual(len(r["rejected_donations"]), 2)

    def test_unavailable_donations(self):
        for status in ("reserved", "review", "rejected", "delivered"):
            r = run(percept([donation(status=status)]))
            self.assertEqual(r["recommendations"], [], status)

    def test_unit_mismatch_rejected(self):
        r = run(percept([donation(unit="كيلو")]))
        self.assertEqual(r["recommendations"], [])
        self.assertIn("وحدة", r["rejected_donations"][0]["reason"])

    def test_invalid_quantity(self):
        for q in (0, -3, "abc", None, float("nan")):
            r = run(percept([donation(quantity=q)]))
            self.assertEqual(r["recommendations"], [], repr(q))

    def test_missing_distance_is_not_invented(self):
        r = run(percept([donation(distance_km=None)]))
        rec = r["recommendations"][0]
        self.assertIsNone(rec["distance_km"])
        self.assertIn("لا توجد مسافة", rec["route_note"])

    def test_invalid_distance_ignored(self):
        r = run(percept([donation(distance_km=-5)]))
        self.assertIsNone(r["recommendations"][0]["distance_km"])

    def test_invalid_coordinates_handled(self):
        r = run(percept([donation(distance_km=None, pickup_latitude=999, pickup_longitude="x")]))
        self.assertIsNone(r["recommendations"][0]["distance_km"])
        self.assertIn("إحداثيات", r["recommendations"][0]["route_note"])

    def test_scores_use_existing_weights(self):
        # category 35 + quantity 25 (exact) + expiry 16 (<=6h) + distance 12 (<=5km) + priority 5
        r = run(percept())
        self.assertEqual(r["recommendations"][0]["score"], 35 + 25 + 16 + 12 + 5)

    def test_priority_changes_score_by_exact_difference(self):
        hi = run(percept(need={"category": "وجبات جاهزة", "quantity": 20, "unit": "وجبة", "priority": 5}))
        lo = run(percept(need={"category": "وجبات جاهزة", "quantity": 20, "unit": "وجبة", "priority": 1}))
        self.assertEqual(hi["recommendations"][0]["score"] - lo["recommendations"][0]["score"], 4)

    def test_expiry_urgency_ranking(self):
        r = run(percept([donation("LATE", expires_at=iso(60)), donation("SOON", expires_at=iso(1))]))
        self.assertEqual([x["donation_id"] for x in r["recommendations"]], ["SOON", "LATE"])

    def test_tie_break_by_expiry_then_distance(self):
        r = run(percept([donation("FAR", distance_km=4.5), donation("NEAR", distance_km=4.0)]))
        # same bucket => same score and expiry; nearer distance wins
        self.assertEqual(r["recommendations"][0]["donation_id"], "NEAR")

    def test_limit_respected(self):
        ds = [donation(f"D{i}") for i in range(8)]
        self.assertEqual(len(run(percept(ds, limit=3))["recommendations"]), 3)

    def test_missing_need_asks_for_more_information(self):
        for need in ({}, {"category": "", "quantity": 5, "unit": "وجبة"},
                     {"category": "وجبات جاهزة", "quantity": -1, "unit": "وجبة"}):
            r = run(percept(need=need))
            self.assertEqual(r["selected_action"], "ask_for_more_information")
            self.assertEqual(r["recommendations"], [])

    def test_garbage_percepts_do_not_crash(self):
        for bad in (None, [], "x", 5, {}, {"donations": "nope"}, {"donations": [None, 3, "x"]}):
            r = run(bad)
            self.assertIn(r["selected_action"],
                          ("ask_for_more_information", "no_feasible_donations"))

    def test_naive_timestamps_are_treated_as_utc(self):
        naive = (NOW + timedelta(hours=3)).replace(tzinfo=None).isoformat()
        r = run(percept([donation(expires_at=naive)]))
        self.assertEqual(len(r["recommendations"]), 1)


class ConfirmationSafetyTests(unittest.TestCase):
    def test_selected_donation_asks_for_confirmation(self):
        r = run(percept(selected_donation_id="D1"))
        self.assertEqual(r["selected_action"], "ask_user_for_confirmation")
        self.assertEqual(r["selected_donation_id"], "D1")
        self.assertFalse(r["writes_to_database"])

    def test_selected_donation_no_longer_available_is_not_confirmed(self):
        r = run(percept([donation(status="reserved")], selected_donation_id="D1"))
        self.assertNotEqual(r["selected_action"], "ask_user_for_confirmation")

    def test_agent_never_writes_or_requests(self):
        import ast
        tree = ast.parse(pathlib.Path(agent_module.__file__).read_text("utf-8"))
        imported = set()
        for node in ast.walk(tree):
            if isinstance(node, ast.Import):
                imported |= {a.name.split(".")[0] for a in node.names}
            elif isinstance(node, ast.ImportFrom):
                imported.add((node.module or "").split(".")[0])
        for forbidden in ("supabase", "requests", "urllib", "httpx", "socket",
                          "http", "sqlite3", "subprocess", "os"):
            self.assertNotIn(forbidden, imported)
        calls = {n.func.id for n in ast.walk(tree)
                 if isinstance(n, ast.Call) and isinstance(n.func, ast.Name)}
        self.assertNotIn("open", calls)
        self.assertFalse(run(percept())["writes_to_database"])

    def test_percept_is_not_mutated(self):
        p = percept()
        before = copy.deepcopy(p)
        run(p)
        self.assertEqual(p, before)

    def test_deterministic_for_same_percept_and_time(self):
        self.assertEqual(run(percept()), run(percept()))


try:
    from fastapi.testclient import TestClient
    from app import app
    HAVE_API = True
except Exception:  # fastapi/httpx not installed
    HAVE_API = False


@unittest.skipUnless(HAVE_API, "fastapi/httpx not installed")
class ApiTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(app)

    def test_health_still_works(self):
        self.assertEqual(self.client.get("/health").json()["status"], "ok")

    def test_agent_run_returns_new_agent_result(self):
        body = percept([donation(expires_at=iso(30))])
        r = self.client.post("/agent/run", json=body)
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json()["selected_action"], "present_recommendations")

    def test_agent_run_new_percept_and_bad_data(self):
        r = self.client.post("/agent/run", json={"need": {}, "donations": [{"x": 1}]})
        self.assertEqual(r.status_code, 200)
        self.assertEqual(r.json()["selected_action"], "ask_for_more_information")


if __name__ == "__main__":
    unittest.main()
