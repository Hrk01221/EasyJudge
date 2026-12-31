from sqlalchemy import Column, Integer, String, DateTime
from app.db.base_class import Base
from sqlalchemy.sql import func


class Contest(Base):
    __tablename__ = "contests"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String, nullable=False)
    contest_type = Column(String, nullable=True) # Division,Cup etc

    start_time = Column(DateTime(timezone=True), nullable=False)
    duration = Column(Integer, nullable=False)  # Seconds

    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)