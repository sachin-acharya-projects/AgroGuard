# AgroGuard Backend

FastAPI backend service for crop disease detection.

## Features
- **FastAPI-powered**: High-performance asynchronous API endpoints.
- **Pydantic V2**: Robust data validation and settings management.
- **Layered Architecture**: Clean separation of concerns (API -> Services -> Schemas).
- **YOLOv8 Inference**: Real-time crop disease classification.
- **Auto-generated Documentation**: Swagger/OpenAPI docs served at `/api/v1/docs`.

## Setup

1.  **Shared Virtual Environment**: The backend uses the shared `.venv` at the root.
2.  **Environment Variables**: Create a `.env` file from `.env.example`:
    ```bash
    cp .env.example .env
    ```

## Running the Server
From the project root:
```bash
make backend
```
Or directly using the virtual environment:
```bash
.venv/bin/uvicorn app.main:app --reload --app-dir backend
```

## API Structure
- **Redirects**: `/` redirects to `/api/v1/docs`.
- **Health Check**: `/api/v1/health`
- **Disease Prediction**: `/api/v1/predict` (Accepts multipart/form-data image)

## Code Standards
- **Linting**: Ruff and MyPy (Strict).
- **Formatting**: Black.
- Run `make lint` and `make format` from the root to ensure compliance.
