from sqlalchemy import Column, ForeignKey, Integer, String, Table
from sqlalchemy.orm import relationship
from app.db.base_class import Base

problem_tags = Table(
    "problem_tags",
    Base.metadata,
    Column("problem_id", String, ForeignKey("problems.id", ondelete="CASCADE"), primary_key=True),
    Column("tag_id", Integer, ForeignKey("tags.id", ondelete="CASCADE"), primary_key=True),
)


class Tag(Base):
    __tablename__ = "tags"

    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True, nullable=False)   # "Dynamic Programming"
    slug = Column(String, unique=True, nullable=False)   # "dynamic-programming"

