from sqlalchemy.orm import Session
from ..models.models import Analysis
from typing import Any, Dict, Optional


def save_analysis(
    db: Session,
    process_name: str,
    industry: str,
    process_description: str,
    ai_result: Dict[str, Any],
) -> Optional[Analysis]:
    """Persist an Analysis record and return the persisted instance.

    Returns `None` if the commit failed.
    """
    obj = Analysis(
        process_name=process_name,
        industry=industry,
        process_description=process_description,
        ai_result=ai_result,
    )
    db.add(obj)
    try:
        db.commit()
        db.refresh(obj)
        # Return the persisted model instance from the session to ensure DB identity
        return db.get(Analysis, obj.id)
    except Exception:
        db.rollback()
        return None
