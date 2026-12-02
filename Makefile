ROOT_DIR := $(shell pwd)
BACKEND_DIR := $(ROOT_DIR)/backend
FRONTEND_DIR := $(ROOT_DIR)/frontend
ML_DIR := $(ROOT_DIR)/ml
PYTHON := python3
NODE := npm
VENV := $(ROOT_DIR)/.venv
BIN := $(VENV)/bin

.PHONY: help dev backend frontend ml-train lint format build build-frontend venv install

help: ## Display this help screen
	@echo "AgroGuard Makefile"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

venv: ## Create a shared virtual environment
	@if [ ! -d "$(VENV)" ]; then \
		$(PYTHON) -m venv $(VENV); \
		echo "Created virtual environment in $(VENV)"; \
	fi

install: venv ## Install all dependencies (Backend, ML, Frontend)
	$(BIN)/pip install --upgrade pip
	$(BIN)/pip install types-PyYAML
	$(BIN)/pip install -e $(BACKEND_DIR)
	$(BIN)/pip install -e $(ML_DIR)
	cd $(FRONTEND_DIR) && $(NODE) install
	@echo "All dependencies installed successfully."

dev: ## Run backend and frontend concurrently
	$(MAKE) -j2 backend-run frontend-run

backend-run:
	cd $(BACKEND_DIR) && $(BIN)/uvicorn app.main:app --reload

frontend-run:
	cd $(FRONTEND_DIR) && $(NODE) run dev

backend: ## Run FastAPI server
	$(MAKE) backend-run

frontend: ## Run React dev server
	$(MAKE) frontend-run

ml-train: ## Run training pipeline
	cd $(ML_DIR) && $(BIN)/python training/train.py

lint: ## Run all linters (Ruff, MyPy, ESLint)
	$(BIN)/ruff check $(BACKEND_DIR) $(ML_DIR)
	cd $(BACKEND_DIR) && $(BIN)/mypy app --explicit-package-bases
	cd $(ML_DIR) && $(BIN)/mypy training utils --explicit-package-bases
	cd $(FRONTEND_DIR) && $(NODE) run lint

format: ## Format all code (Ruff, Black, Prettier, ESLint)
	$(BIN)/ruff check --fix $(BACKEND_DIR) $(ML_DIR)
	$(BIN)/black $(BACKEND_DIR) $(ML_DIR)
	cd $(FRONTEND_DIR) && $(NODE) run lint:fix && $(NODE) run format

build-frontend: ## Build production frontend assets
	cd $(FRONTEND_DIR) && $(NODE) run build

build: ## Build all project components
	$(MAKE) build-frontend
