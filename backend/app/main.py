import importlib
import os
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

# Allow local development and the deployed frontend to access the API
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:3000",
    "http://localhost:80",
]
frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    allowed_origins.append(frontend_url.rstrip("/"))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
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
