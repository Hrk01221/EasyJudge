from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.user_statistics import UserStatistics
from app.schemas.statistics_schema import UserStatisticsResponse

router = APIRouter()


@router.get("/get-statistics/{user_id}", response_model=UserStatisticsResponse)
def get_user_statistics(user_id: int, db: Session = Depends(get_db)):
    stats = db.query(UserStatistics).filter(UserStatistics.user_id == user_id).first()

    if stats is None:
        raise HTTPException(status_code=404, detail="Statistics not found")

    return {"status": "success", "data": stats}