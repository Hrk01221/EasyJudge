from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from app.db.session import get_db
from app.models.user_statistics import UserStatistics
from app.schemas.statistics_schema import UserStatisticsResponse
from app.models.user_activity import UserActivity
from app.models.user import User

router = APIRouter(prefix="/users" , tags=["statistics"])

TZ = ZoneInfo("Asia/Dhaka")

@router.get("/{user_id}/statistics", response_model=UserStatisticsResponse)
def get_user_statistics(user_id: int, db: Session = Depends(get_db)):
    stats = db.query(UserStatistics).filter(UserStatistics.user_id == user_id).first()

    if stats is None:
        raise HTTPException(status_code=404, detail="Statistics not found")

    return {"status": "ok", "data": stats}

@router.get("/{user_id}/activity")
def get_activity(user_id: int, db: Session = Depends(get_db)):
    since = datetime.now(TZ).date() - timedelta(days=371)
    rows = db.query(UserActivity).filter(
        UserActivity.user_id == user_id, UserActivity.date >= since
    ).all()
    return {"status": "ok", "data": [
        {"date": r.date, "submissions": r.submissions, "solved": r.solved}
        for r in rows
    ]}