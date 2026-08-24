import importlib
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        from .database.session import init_db

        init_db()
    except Exception as e:
        import logging

        logging.warning("DB init skipped on startup: %s", e)
    yield


app = FastAPI(title="AI Future Process Designer", lifespan=lifespan)

# Allow the frontend dev server and localhost to access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:80"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Import routes after app definition; use importlib to avoid relative import edge-cases
try:
    routes_mod = importlib.import_module("app.api.routes")
    app.include_router(routes_mod.router, prefix="/api")
except Exception as e:
    import logging

    logging.warning("Failed to include API routes: %s", e)
