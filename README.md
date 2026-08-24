# AI Future Process Designer

Minimal Enterprise AI MVP to analyse business processes and recommend improvements.

## Overview

This repository contains a simple, modular MVP demonstrating:
- React + Vite frontend
- FastAPI backend with SQLAlchemy + SQLite
- AI service abstraction with a mock provider (swappable for real LLMs)
- Basic tests for core endpoints

## Run backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate    # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Important: for reliable DB initialization and SQLAlchemy compatibility use Python 3.11 or 3.12. If you run into SQLAlchemy import errors on newer Python versions, create a 3.11 venv and install requirements there.

## Run frontend

```bash
cd frontend
npm install
npm run dev
```

See `backend/.env.example` for required environment variables.

Tailwind setup (optional):

```bash
cd frontend
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

The repo already includes `tailwind.config.cjs` and `postcss.config.cjs` and the base CSS directives in `frontend/src/index.css`.

CI
--
This project includes a simple GitHub Actions workflow at `.github/workflows/ci.yml` that runs the backend tests on push and pull requests.

Badge
--
You can add an actions badge after you push the repo to GitHub. Example (replace `<owner>` and `<repo>`):

```
![CI](https://github.com/<owner>/<repo>/actions/workflows/ci.yml/badge.svg)
```


If you want to use OpenAI as the provider, set in `backend/.env`:

```
AI_PROVIDER=openai
OPENAI_API_KEY=your_api_key_here
```

Keep API keys secret and do not commit them to source control.
\nPR trigger: 2026-08-15T17:16:32.1509989+05:30
