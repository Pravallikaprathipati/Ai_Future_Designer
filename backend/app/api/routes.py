from fastapi import APIRouter, Depends, HTTPException
from ..schemas import schemas
from ..services.ai_service import AIService
from typing import List

router = APIRouter()


def get_db():
    # Delay importing heavy DB modules until runtime.
    # Some Python/SQLAlchemy combinations fail during import; in that case,
    # continue serving the API without persistence instead of crashing every request.
    try:
        import importlib

        session_mod = importlib.import_module("app.database.session")
        SessionLocal = getattr(session_mod, "SessionLocal", None)
    except Exception:
        yield None
        return

    if SessionLocal is None:
        yield None
        return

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

    if db is None:
        return {
            "id": 0,
            "process_name": input.process_name,
            "industry": input.industry or "",
            "process_description": input.process_description,
            "ai_result": result,
            "created_at": __import__("datetime").datetime.utcnow(),
        }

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
    if db is None:
        return []

    from ..models import models

    items = db.query(models.Analysis).order_by(models.Analysis.created_at.desc()).all()
    return items


@router.get("/analyses/{analysis_id}", response_model=schemas.AnalysisOut)
def get_analysis(analysis_id: int, db=Depends(get_db)):
    if db is None:
        raise HTTPException(status_code=404, detail="Analysis not found")

    from ..models import models

    item = db.query(models.Analysis).filter(models.Analysis.id == analysis_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return item
