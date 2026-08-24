# AI Future Process Designer Architecture

## System Diagram

```mermaid
flowchart LR
    User[User]
    Frontend[React + Vite Frontend\nPort 5174 local / Port 80 Docker]
    API[FastAPI Backend\nPort 8000]
    Routes[API Routes\n/analyze\n/analyses\n/health]
    AI[AI Service Abstraction]
    Mock[Mock Provider\nDefault for local demo]
    OpenAI[OpenAI Provider\nOptional with API key]
    DB[(SQLite Database\nanalyses table)]

    User -->|Enter process details| Frontend
    Frontend -->|HTTP JSON requests| API
    API --> Routes
    Routes --> AI
    AI --> Mock
    AI -.-> OpenAI
    Routes -->|Save and read analyses| DB
    API -->|JSON analysis response| Frontend
    Frontend -->|Display insights and history| User
```

## Components

- **React + Vite frontend:** Collects process name, industry, and description. Displays the analysis result and saved history.
- **FastAPI backend:** Validates requests, exposes REST endpoints, coordinates AI analysis, and handles persistence.
- **AI service abstraction:** Allows the application to use the deterministic mock provider for demonstrations or the optional OpenAI provider for live AI analysis.
- **SQLite database:** Stores submitted process details, structured AI results, and timestamps in the `analyses` table.

## Request Flow

1. The user enters a business process in the React form.
2. The frontend sends a `POST /api/analyze` request to FastAPI.
3. FastAPI validates the request using Pydantic schemas.
4. The AI service analyzes the process through the configured provider.
5. The structured result is saved to SQLite.
6. FastAPI returns the analysis to the frontend.
7. The frontend displays the summary, problems, automation opportunities, recommendations, expected benefits, risks, and confidence level.
8. The History view retrieves saved analyses through `GET /api/analyses`.
