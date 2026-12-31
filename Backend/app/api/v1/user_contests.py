from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import exists
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.contest import Contest
from app.models.contest_problem_result import ContestProblemResult
from app.models.contest_registration import ContestRegistration
from app.models.user import User

router = APIRouter(prefix="/users", tags=["contests"])


@router.get("/{user_id}/contests")
def get_user_contests(user_id: int, db: Session = Depends(get_db)):
    if db.get(User, user_id) is None:
        raise HTTPException(404, "User not found")

    attempted = exists().where(
        ContestProblemResult.contest_id == ContestRegistration.contest_id,
        ContestProblemResult.user_id == ContestRegistration.user_id,
    )

    rows = (
        db.query(ContestRegistration, Contest)
        .join(Contest, Contest.id == ContestRegistration.contest_id)
        .filter(ContestRegistration.user_id == user_id, attempted)
        .order_by(Contest.start_time.desc())
        .all()
    )

    return {
        "status": "success",
        "data": [
            {
                "contest_id": c.id,
                "title": c.title,
                "contest_type": c.contest_type,
                "start_time": c.start_time,
                "rank": r.final_rank,
                "solved_count": r.solved_count,
                "score": r.score,
                "penalty": r.penalty,
                "rating_before": r.rating_before,
                "rating_after": r.rating_after,
            }
            for r, c in rows
        ],
    }