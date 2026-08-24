# AI Future Process Designer (Backend)

This backend is a minimal FastAPI application for the AI Future Process Designer MVP. It provides endpoints for analyzing business processes, storing structured AI analysis results in SQLite, and returning history.

Quickstart

1. Create a virtual environment and install dependencies:

   python -m venv .venv
   .\.venv\Scripts\Activate
   pip install -r requirements.txt

2. Copy .env.example to .env and configure if needed.

3. Run the app:

   uvicorn app.main:app --reload --port 8000

API Endpoints

- GET /api/health
- POST /api/analyze
- GET /api/analyses
- GET /api/analyses/{id}

Notes

- The AI provider is pluggable. By default `mock` is used for safe local development and tests.
- Do not commit real API keys. Use environment variables or a secret store.
