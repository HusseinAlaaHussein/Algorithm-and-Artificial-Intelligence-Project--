"""Local FastAPI service for the goal-based food rescue agent."""

from fastapi import Body, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from agent import agent_function


app = FastAPI(
    title="AI Food Rescue - وكيل التوصية",
    description=(
        "وكيل قائم على الهدف يستخدم بحث GBFS لترتيب التبرعات المناسبة. "
        "نقاط التوافق إرشادية وليست احتمالًا إحصائيًا للنجاح."
    ),
    version="1.0.0",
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
        "https://zad-food-rescue.vercel.app",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"], #
)


@app.get("/health")
def health():
    """Small endpoint to confirm that the local service is running."""
    return {"status": "ok", "service": "food-rescue-recommender"}

# endpoint
@app.post("/agent/run")
def agent_run(percept: dict = Body(...)):
   
    return agent_function(percept)
