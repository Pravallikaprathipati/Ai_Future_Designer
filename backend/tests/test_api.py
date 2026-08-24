from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def test_health():
    r = client.get("/api/health")
    assert r.status_code == 200
    assert r.json().get("status") == "ok"


def test_analyze_and_history(monkeypatch):
    # Mock the AIService to return deterministic result
    def fake_analyze_process(self, name, industry, desc):
        return {
            "summary": "fake",
            "current_steps": [],
            "problems": [],
            "repetitive_tasks": [],
            "automation_opportunities": [],
            "recommendations": [],
            "expected_benefits": [],
            "risks": [],
            "confidence": "low",
            "additional_information_needed": [],
        }

    from app.services.ai_service import AIService
    monkeypatch.setattr(AIService, "analyze_process", fake_analyze_process)

    # Mock save_analysis to avoid DB dependency in tests
    def fake_save_analysis(db, process_name, industry, process_description, ai_result):
        return {
            "id": 1,
            "process_name": process_name,
            "industry": industry,
            "process_description": process_description,
            "ai_result": ai_result,
            "created_at": "2026-01-01T00:00:00"
        }

    import sys
    import types
    fake_mod = types.ModuleType("app.services.storage")
    fake_mod.save_analysis = fake_save_analysis
    monkeypatch.setitem(sys.modules, "app.services.storage", fake_mod)

    # Override get_db dependency to avoid importing SQLAlchemy during tests
    import app.api.routes as routes_module
    client.app.dependency_overrides[routes_module.get_db] = lambda: None

    payload = {
        "process_name": "Test Process",
        "industry": "IT",
        "process_description": "Step 1. Step 2."
    }

    r = client.post("/api/analyze", json=payload)
    assert r.status_code == 200
    data = r.json()
    assert data["process_name"] == "Test Process"

    # Note: history endpoint tested separately in environments with SQLAlchemy support.


def test_db_dependency_falls_back_when_sqlalchemy_unavailable(monkeypatch):
    import importlib

    import app.api.routes as routes_module

    real_import = importlib.import_module

    def fake_import(name, package=None):
        if name == "app.database.session":
            raise AssertionError("simulated SQLAlchemy incompatibility")
        return real_import(name, package)

    monkeypatch.setattr(importlib, "import_module", fake_import)

    db_gen = routes_module.get_db()
    value = next(db_gen)
    assert value is None

