"""Local FastAPI service for the first, explainable recommendation milestone."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from recommendation import RecommendationRequest, recommend


app = FastAPI(
    title="AI Food Rescue - مساعد التوصية",
    description=(
        "نسخة أولى بقواعد واضحة لترتيب التبرعات المناسبة لاحتياجات الجمعية. "
        "نقاط التوافق ليست احتمالًا إحصائيًا للنجاح."
    ),
    version="0.1.0",
)

# Local development ports used by the project's Live Server / preview.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5501",
        "http://127.0.0.1:4177",
        "http://localhost:4177",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health():
    """Small endpoint to confirm that the local service is running."""
    return {"status": "ok", "service": "food-rescue-recommender"}


@app.post("/recommendations")
def recommendations(request: RecommendationRequest):
    """Rank available donations for one charity using transparent rules."""
    return recommend(request)
