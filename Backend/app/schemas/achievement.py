from datetime import datetime
from pydantic import BaseModel


class UserAchievementOut(BaseModel):
    code: str
    name: str
    description: str
    icon: str
    category: str
    unlocked_at: datetime

class UserAchievementsResponse(BaseModel):
    status: str
    data: list[UserAchievementOut]