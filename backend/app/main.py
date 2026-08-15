from fastapi import FastAPI

app = FastAPI(title="AI Future Process Designer")


@app.on_event("startup")
def on_startup():
    # Delay DB init import to avoid heavy imports at module import time
    from .database.session import init_db
    init_db()

# Import routes after app definition; routes import is lightweight now
from .api import routes
app.include_router(routes.router)
