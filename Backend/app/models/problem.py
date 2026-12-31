from sqlalchemy import (
    Boolean, Column,
    Integer, String, Text
)
from sqlalchemy.orm import relationship
from app.db.base_class import Base
from app.models.tag import problem_tags
from sqlalchemy import text

class Problem(Base):
    __tablename__ = "problems"

    id = Column(
            String,
            primary_key=True,
            server_default=text("concat('EJ-', nextval('problem_code_seq'))"),
    ) # EJ-XYZ
    slug = Column(String, unique=True, nullable=False)

    title = Column(String, nullable=False)
    statement = Column(Text, nullable=False)

    rating = Column(Integer,nullable=False)
    difficulty = Column(String, nullable=False)  # easy / medium / hard

    time_limit_ms = Column(Integer, nullable=False)
    memory_limit_mb = Column(Integer, nullable=False)

    is_public = Column(Boolean, nullable=False, default=False)
    
    tags = relationship("Tag", secondary=problem_tags)