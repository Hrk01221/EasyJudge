from sqlalchemy import Column , Integer , String , DateTime
from sqlalchemy.sql import func
from app.db.base_class import Base

class PendingUser(Base):
    __tablename__ = "pending_users"

    id = Column(Integer , primary_key=True , index=True)
    
    username = Column(String , unique=True , nullable=False , index=True)
    email = Column(String , unique=True , nullable=False , index=True)

    hashed_otp = Column(String, nullable=True)
    otp_created_at = Column(DateTime(timezone=True) , nullable=True)

    hashed_password = Column(String , nullable=False)

    otp_attempts = Column(Integer , default=0)

    created_at = Column(DateTime(timezone=True),server_default=func.now())