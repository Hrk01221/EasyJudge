from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload

from app.db.session import get_db
from app.models.user import User
from app.models.user_achievement import UserAchievement
from app.schemas.achievement import UserAchievementsResponse , UserAchievementOut

router = APIRouter(prefix="/users" , tags=["achievement"])


@router.get("/{user_id}/achievements", response_model=UserAchievementsResponse)
def get_user_achievements(user_id: int, db: Session = Depends(get_db)):
    if db.get(User, user_id) is None:
        raise HTTPException(status_code=404, detail="User not found")

    rows = (
        db.query(UserAchievement)
        .options(joinedload(UserAchievement.achievement))
        .filter(UserAchievement.user_id == user_id)
        .order_by(UserAchievement.unlocked_at.desc())
        .all()
    )

    return UserAchievementsResponse(
        status="ok",
        data=[
            UserAchievementOut(
                code=ua.achievement.code,
                name=ua.achievement.name,
                description=ua.achievement.description,
                icon=ua.achievement.icon,
                category=ua.achievement.category,
                unlocked_at=ua.unlocked_at,
            )
            for ua in rows
        ],
    )