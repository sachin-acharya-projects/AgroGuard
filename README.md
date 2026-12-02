# AgroGuard - AI-Powered Crop Disease Detection

AgroGuard is a full-stack AI platform designed to help farmers and agronomists identify crop diseases early using machine learning.

## Project Overview

This repository contains a complete solution for crop disease detection, including:
- **Backend**: A high-performance FastAPI service for serving ML models and handling business logic.
- **Frontend**: A modern React + TypeScript application for user interaction and image analysis.
- **ML**: A dedicated training and evaluation pipeline for crop disease classification.

## Architecture

- **Backend**: Python 3.12+ / FastAPI / Pydantic V2 / YOLOv8
- **Frontend**: React 18+ / TypeScript / Vite / TailwindCSS / ESLint 9 (Flat Config)
- **ML**: Python 3.12+ / Ultralytics YOLOv8 / PyYAML

## Quick Start

### Prerequisites
- Python 3.12+
- Node.js 20+
- Make

### Installation
Run the following command from the root directory to create a virtual environment and install all dependencies:
```bash
make install
```

### Development
To run both the backend and frontend concurrently:
```bash
make dev
```

### Build
To build the production frontend assets:
```bash
make build
```

## Project Structure
- `backend/`: FastAPI application code and data.
- `frontend/`: React + Vite application.
- `ml/`: Training and evaluation pipeline scripts.
- `archive/`: Legacy codebase for reference.
- `docs/`: Additional project documentation.

For detailed information, please refer to the README files in each subdirectory.
