from pydantic import BaseModel , ConfigDict

class UserProfileResponse(BaseModel):
    full_name : str | None = None
    institution : str | None = None
    location : str | None = None
    description : str | None = None

    
