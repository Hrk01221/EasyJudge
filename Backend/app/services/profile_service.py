from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models.user_models.user_profile import UserProfile
from app.schemas.userProfile_schema import UserProfileResponse

def get_profile_info(db:Session,id:int):
    profile = db.query(UserProfile).filter(UserProfile.user_id == id).first()
    if profile is None:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile

def update_profile_info(db:Session,id:int,updated:UserProfileResponse):
    profile = get_profile_info(db,id)

    for field,value in updated.model_dump(exclude_unset = True).items():
        setattr(profile , field, value) # set profile.field = value

    db.commit()
    db.refresh(profile)
    return profile

