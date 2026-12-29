
from datetime import datetime, timezone
from typing import Any

# 1
def _utc(value: datetime) -> datetime:
    """Treat a timestamp without a timezone as UTC for predictable comparison."""
    if value.tzinfo is None:
        return value.replace(tzinfo=timezone.utc)
    return value.astimezone(timezone.utc)

# 2
def _quantity_points(donation_quantity: float, needed_quantity: float) -> int:
    """Give up to 25 points based on how close the two quantities are."""
    ratio = min(donation_quantity, needed_quantity) / max(
        donation_quantity, needed_quantity
    )
    return round(25 * ratio)

# 3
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

# 4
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

# 5
def _score(donation: Any, need: Any, now: datetime) -> dict[str, Any]:
    hours_left = (_utc(donation.expires_at) - now).total_seconds() / 3600
    expiry_points, expiry_reason = _expiry_points(hours_left)
    distance_points, distance_reason = _distance_points(donation.distance_km)
    quantity_points = _quantity_points(donation.quantity, need.quantity)

    reasons = [
        "نوع الطعام ({donation.category}) يطابق احتياج الجمعية.",
        (
            f"الكمية {donation.quantity:g} {donation.unit} قريبة من "
            f"الكمية المطلوبة {need.quantity:g} {need.unit}."
        ),
        expiry_reason,
        distance_reafson,
        f"أولوية هذا الاحتياج: {need.priority} من 5.",
    ]
    score = 35 + quantity_points + expiry_points + distance_points + need.priority
    return {"score": score, "reasons": reasons, "hours_left": hours_left}
