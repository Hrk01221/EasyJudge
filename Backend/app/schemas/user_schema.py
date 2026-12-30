from pydantic import BaseModel , EmailStr , Field , ConfigDict 
from datetime import datetime

class UserCreate(BaseModel):
    username : str = Field(min_length=3,max_length=100)
    email : EmailStr
    password : str = Field(min_length=8 , max_length=72)

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    username: str
    email: str
    is_admin: bool
    created_at: datetime
    updated_at: datetime | None = None


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    username: str
    email: EmailStr
