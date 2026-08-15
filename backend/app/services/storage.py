from sqlalchemy.orm import Session
from ..models.models import Analysis
from typing import Any, Dict
from types import SimpleNamespace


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
    # Return a simple object with attributes (ensures tests receive an object with `.id`)
    return SimpleNamespace(
        id=obj.id,
        process_name=obj.process_name,
        industry=obj.industry,
        process_description=obj.process_description,
        ai_result=obj.ai_result,
        created_at=obj.created_at,
    )
