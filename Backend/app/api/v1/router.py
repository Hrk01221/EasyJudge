from fastapi import APIRouter
from app.api.v1 import auth , profile , achievement , statistics , user_contests

api_router = APIRouter()

api_router.include_router(auth.router , prefix="/auth" , tags=["auth"])
api_router.include_router(profile.router , prefix="/profile" , tags=["profile"])
api_router.include_router(achievement.router , prefix="/achievements" , tags=["achievement"])
api_router.include_router(statistics.router , prefix="/statistics" , tags=["statistics"])
api_router.include_router(user_contests.router)