from sqlalchemy import Column, DateTime, ForeignKey, Integer
from sqlalchemy.sql import func
from app.db.base_class import Base

#
class ContestRegistration(Base):
    __tablename__ = "contest_registrations"

    contest_id = Column(Integer, ForeignKey("contests.id", ondelete="CASCADE"), primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    registered_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    solved_count = Column(Integer, nullable=False, default=0, server_default="0")
    score = Column(Integer, nullable=False, default=0, server_default="0")
    penalty = Column(Integer, nullable=False, default=0, server_default="0")  # minutes

    final_rank = Column(Integer, nullable=True)       # set after the contest
    rating_before = Column(Integer, nullable=True)
    rating_after = Column(Integer, nullable=True)