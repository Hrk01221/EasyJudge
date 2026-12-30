from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base_class import Base
from sqlalchemy.ext.hybrid import hybrid_property


class UserStatistics(Base):
    __tablename__ = "user_statistics"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False
    )

    rating = Column(Integer, default=0)
    max_rating = Column(Integer, default=0)

    best_rank = Column(Integer, nullable=True)

    contests_participated = Column(Integer, default=0)
    @hybrid_property
    def problems_solved(self):
        return self.easy_solved + self.medium_solved + self.hard_solved
    easy_solved = Column(Integer, nullable=False, default=0, server_default="0")
    medium_solved = Column(Integer, nullable=False, default=0, server_default="0")
    hard_solved = Column(Integer, nullable=False, default=0, server_default="0")
    total_submissions = Column(Integer, default=0)

    current_streak = Column(Integer, default=0)
    max_streak = Column(Integer, default=0)

    user = relationship("User", back_populates="statistics")