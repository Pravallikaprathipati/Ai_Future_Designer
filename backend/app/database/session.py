from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase
from ..core.config import settings


# Engine and session factory
engine = create_engine(settings.DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


class Base(DeclarativeBase):
    pass


def init_db():
    """Create database tables. Import models lazily to avoid heavy imports at module import time."""
    # Import models so their metadata is registered against `Base`
    try:
        from ..models import models  # noqa: F401
    except Exception:
        # If model import fails (e.g., environment mismatch), propagate to caller
        raise

    # create tables
    Base.metadata.create_all(bind=engine)
