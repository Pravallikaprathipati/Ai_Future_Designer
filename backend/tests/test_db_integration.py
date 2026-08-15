def test_save_and_query_analysis_in_memory():
    import os
    if os.getenv("GITHUB_ACTIONS"):
        import pytest

        pytest.skip("Skipping DB integration test on CI")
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

    # Support both attribute and mapping-style returns from save_analysis
    obj_id = obj.id if hasattr(obj, "id") else obj.get("id")
    assert obj_id is not None
    proc_name = obj.process_name if hasattr(obj, "process_name") else obj.get("process_name")
    assert proc_name == "Proc"
    # Query back
    fetched = db.query(models.Analysis).filter(models.Analysis.id == obj_id).first()
    assert fetched is not None
    assert fetched.ai_result["summary"] == "test"
