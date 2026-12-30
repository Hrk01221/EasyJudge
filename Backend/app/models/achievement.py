from sqlalchemy import Column, Integer, String
from app.db.base_class import Base

class Achievement(Base):
    __tablename__ = "achievements"

    id = Column(Integer, primary_key=True)
    code = Column(String, unique=True, nullable=False)    # "solve_50", stable key for seeding
    name = Column(String, nullable=False)
    description = Column(String, nullable=False)
    icon = Column(String, nullable=False)                 # "trophy", "flame"
    category = Column(String, nullable=False)             # UI grouping only
    metric = Column(String, nullable=False)               # "problems_solved", "max_streak"
    requirement = Column(Integer, nullable=False, default=1)