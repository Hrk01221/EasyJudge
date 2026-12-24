from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.core.config import settings

engine = create_engine(
    url=settings.DB_CONNECTION,
    pool_pre_ping=True,   # reconnect if Neon dropped the connection
    pool_recycle=300,     # replace connections older than 5 minutes
)

LocalSession = sessionmaker(bind=engine)

def get_db():
    session = LocalSession()
    try:
        yield session
    finally:
        session.close()