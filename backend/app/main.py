from fastapi import FastAPI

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

# Import routes after app definition; routes import is lightweight now
from .api import routes
app.include_router(routes.router)
