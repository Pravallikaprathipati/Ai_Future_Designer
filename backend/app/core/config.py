import importlib
import importlib.util
from typing import Optional, TYPE_CHECKING


# For static type checking, import BaseSettings directly so mypy understands the base class
if TYPE_CHECKING:
    try:
        from pydantic_settings import BaseSettings as _BaseSettings  # type: ignore
    except Exception:
        from pydantic import BaseSettings as _BaseSettings  # type: ignore
else:
    # Dynamically choose BaseSettings implementation at runtime to avoid static redefinition
    _spec = importlib.util.find_spec("pydantic_settings")
    if _spec is not None:
        _mod = importlib.import_module("pydantic_settings")
        _BaseSettings = _mod.BaseSettings
    else:
        _mod = importlib.import_module("pydantic")
        _BaseSettings = _mod.BaseSettings


class Settings(_BaseSettings):
    DATABASE_URL: str = "sqlite:///./app.db"
    AI_PROVIDER: str = "mock"
    OPENAI_API_KEY: Optional[str] = None
    OPENAI_MODEL: str = "gpt-3.5-turbo"

    class Config:
        env_file = ".env"


settings = Settings()
