from fastapi import APIRouter, Depends, HTTPException
from ..schemas import schemas
from ..services.ai_service import AIService
from typing import List

router = APIRouter()


def get_db():
    # Delay importing heavy DB modules until runtime
    from ..database.session import SessionLocal

    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/health")
def health():
    return {"status": "ok"}


@router.post("/analyze", response_model=schemas.AnalysisOut)
def analyze(input: schemas.ProcessInput, db=Depends(get_db)):
    ai = AIService()
    try:
        result = ai.analyze_process(input.process_name, input.industry or "", input.process_description)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"AI service error: {str(e)}")

    try:
        # Delay importing DB model and storage helper until needed
        from ..services import storage

        obj = storage.save_analysis(db, input.process_name, input.industry or "", input.process_description, result)
        if obj is None:
            raise RuntimeError("Failed to persist analysis")
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Database error: {str(e)}")

    return obj


@router.get("/analyses", response_model=List[schemas.AnalysisOut])
def list_analyses(db=Depends(get_db)):
    from ..models import models

    items = db.query(models.Analysis).order_by(models.Analysis.created_at.desc()).all()
    return items


@router.get("/analyses/{analysis_id}", response_model=schemas.AnalysisOut)
def get_analysis(analysis_id: int, db=Depends(get_db)):
    from ..models import models

    item = db.query(models.Analysis).filter(models.Analysis.id == analysis_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return item
