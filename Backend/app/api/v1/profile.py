from fastapi import APIRouter , Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.deps import verify_token
from app.services.profile_service import get_profile_info , update_profile_info
from app.db.session import get_db
from app.schemas.userProfile_schema import UserProfileResponse
from app.models.user import User

router = APIRouter(prefix="/users" , tags=["profile"])

# get User Profile info
@router.get("/{user_id}/profile")
def get_profile(user_id : int , db: Session = Depends(get_db)):
    if db.get(User, user_id) is None:
            raise HTTPException(404, "User not found")
    return {
        "status" : "ok",
        "data" : get_profile_info(db,user_id)
    }

# Update User Profile info
@router.patch("/update-profile")
def update_profile(updated_profile : UserProfileResponse ,  user = Depends(verify_token) , db: Session = Depends(get_db)):
    return {
        "status" : "ok",
        "data" : update_profile_info(db,user.id,updated_profile)
    }