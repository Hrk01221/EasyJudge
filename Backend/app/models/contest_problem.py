from sqlalchemy import Column, ForeignKey, Integer, String, UniqueConstraint , String
from app.db.base_class import Base

# has the problem_id and contest_id (make sure problem.is_public == false)
class ContestProblem(Base):
    __tablename__ = "contest_problems"
    __table_args__ = (UniqueConstraint("contest_id", "label", name="unique_contest_label"),)

    contest_id = Column(Integer, ForeignKey("contests.id", ondelete="CASCADE"), primary_key=True)
    problem_id = Column(String, ForeignKey("problems.id", ondelete="RESTRICT"), primary_key=True)
    label = Column(String, nullable=False)           # A, B, C
    points = Column(Integer, nullable=False, default=100)