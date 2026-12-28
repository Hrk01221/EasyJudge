from sqlalchemy.orm import declarative_base

Base = declarative_base()

from app.models.user_models.user import User
from app.models.token_models.refresh_token import RefreshToken
from app.models.token_models.resetpassword_token import ResetPasswordToken