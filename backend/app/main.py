from fastapi import FastAPI
import importlib


app = FastAPI(title="AI Future Process Designer")


@app.on_event("startup")
def on_startup():
    # Delay DB init import to avoid heavy imports at module import time
    try:
        from .database.session import init_db

        init_db()
    except Exception as e:
        # If DB initialization fails (e.g. incompatible SQLAlchemy/Python),
        # log a warning and continue so the app can still start for development.
        import logging

        logging.warning("DB init skipped on startup: %s", e)


# Import routes after app definition; use importlib to avoid relative import edge-cases

try:
    routes_mod = importlib.import_module("app.api.routes")
    app.include_router(routes_mod.router)
except Exception as e:
    import logging

    logging.warning("Failed to include API routes: %s", e)
