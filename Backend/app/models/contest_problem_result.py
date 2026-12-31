from sqlalchemy import Column, DateTime, ForeignKeyConstraint, Integer,String
from app.db.base_class import Base

# Has the contest_id , problem id , user_id basis data
class ContestProblemResult(Base):
    __tablename__ = "contest_problem_results"
    __table_args__ = (
        ForeignKeyConstraint(
            ["contest_id", "user_id"],
            ["contest_registrations.contest_id", "contest_registrations.user_id"],
            ondelete="CASCADE",
        ),
        ForeignKeyConstraint(
            ["contest_id", "problem_id"],
            ["contest_problems.contest_id", "contest_problems.problem_id"],
            ondelete="CASCADE",
        ),
    )

    contest_id = Column(Integer, primary_key=True)
    user_id = Column(Integer, primary_key=True)
    problem_id = Column(String, primary_key=True)

    wrong_attempts = Column(Integer, nullable=False, default=0, server_default="0")
    solved_at = Column(DateTime(timezone=True), nullable=True)  # None = unsolved