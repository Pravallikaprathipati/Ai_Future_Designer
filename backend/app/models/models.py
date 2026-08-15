from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.types import JSON
from datetime import datetime
from ..database.session import Base


class Analysis(Base):
    __tablename__ = "analyses"

    id = Column(Integer, primary_key=True, index=True)
    process_name = Column(String, nullable=False)
    industry = Column(String, nullable=True)
    process_description = Column(String, nullable=False)
    ai_result = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
