def test_save_and_query_analysis_in_memory():
    # Import SQLAlchemy lazily to avoid import-time issues during test collection
    try:
        from sqlalchemy import create_engine
        from sqlalchemy.orm import sessionmaker
    except Exception as e:  # pragma: no cover - environment incompatibility
        import pytest

        pytest.skip(f"Skipping DB integration test; sqlalchemy import failed: {e}")

    # Create an in-memory SQLite DB and bind models' metadata to it
    engine = create_engine("sqlite:///:memory:", connect_args={"check_same_thread": False})
    # Import models and storage after engine is ready
    from app.models import models

    models.Base.metadata.create_all(bind=engine)
    SessionLocal = sessionmaker(bind=engine)
    db = SessionLocal()

    from app.services.storage import save_analysis

    ai_result = {"summary": "test", "recommendations": []}
    obj = save_analysis(db, "Proc", "IT", "desc", ai_result)

    assert obj.id is not None
    assert obj.process_name == "Proc"
    # Query back
    fetched = db.query(models.Analysis).filter(models.Analysis.id == obj.id).first()
    assert fetched is not None
    assert fetched.ai_result["summary"] == "test"
