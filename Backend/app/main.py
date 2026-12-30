from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.db.session import engine
from app.api.v1.router import api_router
from app.db import base 

app = FastAPI()
app.include_router(api_router,prefix=settings.API_V1_STR)

origins = [settings.FRONTEND_API]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, # allow frontend
    allow_credentials= True,
    allow_methods=["*"], # allow everything for get , put , post , delete
    allow_headers= ["*"]
)


@app.get("/")
def home():
    return {
        "message" : f"Server running on port {settings.PORT}"
    }


# admin part, local development only
from sqladmin import Admin, ModelView
from app.models.user import User
from app.models.user_profile import UserProfile
from app.models.achievement import Achievement
from app.models.user_achievement import UserAchievement
from app.models.user_statistics import UserStatistics

class UserAdmin(ModelView, model=User):
    column_list = [User.id, User.username, User.email]
    column_details_exclude_list = [User.hashed_password]
    form_excluded_columns = [User.hashed_password]
    can_create = False   # users should come through registration

class UserProfileAdmin(ModelView, model=UserProfile):
    name = "User Profile"
    name_plural = "User Profiles"
    column_list = "__all__"

class AchievementAdmin(ModelView, model=Achievement):
    column_list = [
        Achievement.id, Achievement.code, Achievement.name,
        Achievement.icon, Achievement.metric, Achievement.requirement,
    ]

class UserAchievementAdmin(ModelView, model=UserAchievement):
    name = "User Achievement"
    name_plural = "User Achievements"
    column_list = [
        UserAchievement.id, UserAchievement.user_id,
        UserAchievement.achievement_id, UserAchievement.unlocked_at,
    ]

class UserStatisticsAdmin(ModelView, model=UserStatistics):
    name = "User Statistics"
    name_plural = "User Statistics"
    column_list = "__all__"

if settings.ENABLE_ADMIN:
    admin = Admin(app, engine)
    for view in (UserAdmin, UserProfileAdmin, AchievementAdmin,
                 UserAchievementAdmin, UserStatisticsAdmin):
        admin.add_view(view)

# alembic revision --autogenerate -m "add updated_at to user profile"
# alembic upgrade head