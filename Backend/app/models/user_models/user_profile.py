from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base import Base


class UserProfile(Base):
    __tablename__ = "user_profiles"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False
    )

    full_name = Column(String, nullable=True)
    institution = Column(String, nullable=True)
    location = Column(String, nullable=True)
    description = Column(String(200), nullable=True)

    user = relationship("User", back_populates="profile")