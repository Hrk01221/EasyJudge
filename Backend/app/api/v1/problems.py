from fastapi import APIRouter, Depends
from sqlalchemy import func
from sqlalchemy.orm import Session, selectinload

from app.db.session import get_db
from app.models.problem import Problem
from app.schemas.problem_schema import ProblemListResponse

router = APIRouter(prefix="/problems", tags=["problems"])


@router.get("", response_model=ProblemListResponse)
def get_public_problems(db: Session = Depends(get_db)):
    problems = (
        db.query(Problem)
        .options(selectinload(Problem.tags))
        .filter(Problem.is_public.is_(True))
        .order_by(func.length(Problem.id), Problem.id)  # EJ-999 before EJ-1000
        .all()
    )
    return {"status": "ok", "data": problems}