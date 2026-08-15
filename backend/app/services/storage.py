from sqlalchemy.orm import Session
from ..models.models import Analysis
from typing import Any, Dict


def save_analysis(db: Session, process_name: str, industry: str, process_description: str, ai_result: Dict[str, Any]) -> Analysis:
    obj = Analysis(
        process_name=process_name,
        industry=industry,
        process_description=process_description,
        ai_result=ai_result,
    )
    db.add(obj)
    db.commit()
    db.refresh(obj)
    # Return a fresh instance loaded from the session to avoid accidental dict-like returns
    return db.get(Analysis, obj.id)
