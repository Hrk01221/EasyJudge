from sqlalchemy import Column, Date, ForeignKey, Integer
from app.db.base_class import Base


class UserActivity(Base):
    __tablename__ = "user_activity"

    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), primary_key=True)
    date = Column(Date, primary_key=True)
    submissions = Column(Integer, nullable=False, default=0, server_default="0")
    solved = Column(Integer, nullable=False, default=0, server_default="0")