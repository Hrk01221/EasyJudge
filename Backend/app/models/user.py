from sqlalchemy import Column, Integer, String, Boolean, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.db.base_class import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String, unique=True, nullable=False, index=True)
    email = Column(String, unique=True, nullable=False, index=True)
    hashed_password = Column(String, nullable=False)

    is_admin = Column(Boolean, default=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    # Relationships
    profile = relationship(
        "UserProfile",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan"
    )

    achievements = relationship(
        "UserAchievement", 
        back_populates="user", 
        cascade="all, delete-orphan", 
        passive_deletes=True
    )

    statistics = relationship(
        "UserStatistics",
        back_populates="user",
        uselist=False,
        cascade="all, delete-orphan",
        passive_deletes=True,
    )

    # achievements = relationship(
    #     "UserAchievement",
    #     back_populates="user",
    #     cascade="all, delete-orphan"
    # )

    # contest_history = relationship(
    #     "UserContestHistory",
    #     back_populates="user",
    #     cascade="all, delete-orphan"
    # )

    # problem_statistics = relationship(
    #     "UserProblemStatistics",
    #     back_populates="user",
    #     cascade="all, delete-orphan"
    # )

    # submissions = relationship(
    #     "Submission",
    #     back_populates="user",
    #     cascade="all, delete-orphan"
    # )

    # daily_activity = relationship(
    #     "UserDailyActivity",
    #     back_populates="user",
    #     cascade="all, delete-orphan"
    # )