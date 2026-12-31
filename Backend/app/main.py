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
from app.models.refresh_token import RefreshToken
from app.models.user_profile import UserProfile
from app.models.achievement import Achievement
from app.models.user_achievement import UserAchievement
from app.models.user_statistics import UserStatistics
from app.models.contest import Contest
from app.models.problem import Problem
from app.models.contest_problem import ContestProblem
from app.models.contest_registration import ContestRegistration
from app.models.contest_problem_result import ContestProblemResult
from app.models.tag import Tag
from app.models.user_activity import UserActivity


class UserAdmin(ModelView, model=User):
    column_list = [User.id, User.username, User.email]
    column_details_exclude_list = [User.hashed_password]
    form_excluded_columns = [User.hashed_password]
    can_create = False   # users should come through registration


class RefreshTokenAdmin(ModelView, model=RefreshToken):
    name = "Refresh Token"
    name_plural = "Refresh Tokens"
    column_list = [
        RefreshToken.id, RefreshToken.user_id, RefreshToken.created_at,
        RefreshToken.expires_at, RefreshToken.revoked,
    ]
    column_details_exclude_list = [RefreshToken.token_hash]
    form_excluded_columns = [RefreshToken.token_hash, RefreshToken.created_at]
    can_create = False   # tokens come from login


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


class ContestAdmin(ModelView, model=Contest):
    column_list = [
        Contest.id, Contest.title, Contest.contest_type,
        Contest.start_time, Contest.duration,
    ]
    form_excluded_columns = [Contest.created_at]


class ProblemAdmin(ModelView, model=Problem):
    column_list = [
        Problem.id, Problem.slug, Problem.title,
        Problem.difficulty, Problem.is_public,
    ]


class ContestProblemAdmin(ModelView, model=ContestProblem):
    name = "Contest Problem"
    name_plural = "Contest Problems"
    column_list = "__all__"
    form_include_pk = True


class ContestRegistrationAdmin(ModelView, model=ContestRegistration):
    name = "Contest Registration"
    name_plural = "Contest Registrations"
    column_list = "__all__"
    form_include_pk = True


class ContestProblemResultAdmin(ModelView, model=ContestProblemResult):
    name = "Contest Problem Result"
    name_plural = "Contest Problem Results"
    column_list = "__all__"
    form_include_pk = True


class TagAdmin(ModelView, model=Tag):
    name = "Tag"
    name_plural = "Tags"
    column_list = [Tag.id, Tag.name, Tag.slug]

class UserActivityAdmin(ModelView, model=UserActivity):
    name = "User Activity"
    name_plural = "User Activities"
    column_list = "__all__"
    form_include_pk = True

if settings.ENABLE_ADMIN:
    admin = Admin(app, engine)
    for view in (
        UserAdmin, RefreshTokenAdmin, UserProfileAdmin,
        AchievementAdmin, UserAchievementAdmin, UserStatisticsAdmin,
        ContestAdmin, ProblemAdmin, ContestProblemAdmin,
        ContestRegistrationAdmin, ContestProblemResultAdmin, TagAdmin, UserActivityAdmin
    ):
        admin.add_view(view)

# alembic revision --autogenerate -m "add updated_at to user profile"
# alembic upgrade head