"""Readable recommendation rules for AI Food Rescue's first milestone."""

from datetime import datetime, timezone
from pydantic import BaseModel, Field


class CharityNeed(BaseModel):
    category: str = Field(min_length=1, description="مثال: وجبات جاهزة")
    quantity: float = Field(gt=0, description="الكمية المطلوبة")
    unit: str = Field(min_length=1, description="مثال: وجبة أو كيلو")
    priority: int = Field(default=3, ge=1, le=5)


class Donation(BaseModel):
    id: str = Field(min_length=1)
    public_id: int | None = None
    title: str = Field(min_length=1)
    category: str = Field(min_length=1)
    quantity: float = Field(gt=0)
    unit: str = Field(min_length=1)
    expires_at: datetime
    status: str = "available"
    distance_km: float | None = Field(default=None, ge=0)


class RecommendationRequest(BaseModel):
    needs: list[CharityNeed] = Field(default_factory=list)
    donations: list[Donation] = Field(default_factory=list)
    limit: int = Field(default=5, ge=1, le=20)


def _utc(value: datetime) -> datetime:
    """Treat a timestamp without a timezone as UTC for predictable comparison."""
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)


def _quantity_points(donation_quantity: float, needed_quantity: float) -> int:
    """Give up to 25 points based on how close the two quantities are."""
    ratio = min(donation_quantity, needed_quantity) / max(
        donation_quantity, needed_quantity
    )
    return round(25 * ratio)


def _expiry_points(hours_left: float) -> tuple[int, str]:
    if hours_left <= 2:
        return 20, "موعد الانتهاء قريب جدًا، لذا له أولوية في التوزيع."
    if hours_left <= 6:
        return 16, "ينتهي خلال ساعات قليلة."
    if hours_left <= 24:
        return 12, "ينتهي خلال يوم تقريبًا."
    if hours_left <= 48:
        return 6, "ينتهي خلال يومين تقريبًا."
    return 2, "ما زال أمامه وقت أطول قبل الانتهاء."


def _distance_points(distance_km: float | None) -> tuple[int, str]:
    if distance_km is None:
        return 0, "لم تُرسل مسافة المسار، لذلك لم تدخل في الترتيب."
    if distance_km <= 2:
        return 15, "موقع الاستلام قريب جدًا من الجمعية."
    if distance_km <= 5:
        return 12, "موقع الاستلام قريب من الجمعية."
    if distance_km <= 10:
        return 9, "المسافة مناسبة نسبيًا."
    if distance_km <= 20:
        return 5, "المسافة أبعد من الخيارات الأقرب."
    return 1, "المسافة بعيدة، فظهر ترتيب التبرع أقل."


def _score(donation: Donation, need: CharityNeed, now: datetime) -> dict:
    hours_left = (_utc(donation.expires_at) - now).total_seconds() / 3600
    expiry_points, expiry_reason = _expiry_points(hours_left)
    distance_points, distance_reason = _distance_points(donation.distance_km)
    quantity_points = _quantity_points(donation.quantity, need.quantity)

    reasons = [
        f"نوع الطعام ({donation.category}) يطابق احتياج الجمعية.",
        (
            f"الكمية {donation.quantity:g} {donation.unit} قريبة من "
            f"الكمية المطلوبة {need.quantity:g} {need.unit}."
        ),
        expiry_reason,
        distance_reason,
        f"أولوية هذا الاحتياج: {need.priority} من 5.",
    ]
    score = 35 + quantity_points + expiry_points + distance_points + need.priority
    return {"score": score, "reasons": reasons, "hours_left": hours_left}


def recommend(request: RecommendationRequest) -> dict:
    """Return the best matching need per donation, ordered by explainable score."""
    now = datetime.now(timezone.utc)
    if not request.needs:
        return {
            "method": "transparent_rules_v1",
            "notice": "نقاط التوافق ترتيب إرشادي وليست نسبة احتمال النجاح.",
            "message": "أضف احتياجًا واحدًا على الأقل للجمعية لعرض التوصيات.",
            "recommendations": [],
        }

    ranked = []
    for donation in request.donations:
        if donation.status != "available":
            continue

        expiry = _utc(donation.expires_at)
        if expiry <= now:
            continue

        # Category and unit must match exactly; we never compare kilos with meals.
        matching_needs = [
            need
            for need in request.needs
            if need.category.strip() == donation.category.strip()
            and need.unit.strip() == donation.unit.strip()
        ]
        if not matching_needs:
            continue

        best = max(
            (_score(donation, need, now) for need in matching_needs),
            key=lambda result: result["score"],
        )
        ranked.append(
            {
                "donation_id": donation.id,
                "public_id": donation.public_id,
                "title": donation.title,
                "category": donation.category,
                "quantity": donation.quantity,
                "unit": donation.unit,
                "expires_at": expiry.isoformat(),
                "distance_km": donation.distance_km,
                "score": best["score"],
                "reasons": best["reasons"],
                "hours_until_expiry": round(best["hours_left"], 1),
            }
        )

    ranked.sort(
        key=lambda item: (
            -item["score"],
            item["hours_until_expiry"],
            float("inf")
            if item["distance_km"] is None
            else item["distance_km"],
        )
    )
    ranked = ranked[: request.limit]
    return {
        "method": "transparent_rules_v1",
        "notice": "نقاط التوافق ترتيب إرشادي وليست نسبة احتمال النجاح.",
        "message": (
            "تم ترتيب التبرعات المطابقة للاحتياج."
            if ranked
            else "لا توجد تبرعات متاحة تطابق نوع الطعام ووحدته في الاحتياجات المسجلة."
        ),
        "recommendations": [
            {"rank": index + 1, **item} for index, item in enumerate(ranked)
        ],
    }
