from fastapi import APIRouter
from app.api.v1 import auth , profile , achievement , statistics , user_contests , problems

api_router = APIRouter()

api_router.include_router(auth.router , prefix="/auth" , tags=["auth"])
api_router.include_router(profile.router)
api_router.include_router(statistics.router)
api_router.include_router(achievement.router)
api_router.include_router(user_contests.router)
api_router.include_router(problems.router)