# AgroGuard ML Pipeline

Dedicated training and evaluation pipeline for crop disease detection models.

## Overview
This module handles the model lifecycle:
1.  **Dataset Management**: Organizing and splitting raw data.
2.  **Training**: Training custom YOLOv8 classification models.
3.  **Evaluation**: Validating model performance with Top-1 and Top-5 accuracy.
4.  **Export & Deployment**: Automatically updating the backend with newly trained weights.

## Project Structure
- `datasets/`: Storage for training, validation, and test sets.
- `configs/`: YAML configurations for hyperparameters.
- `training/`: Core training and evaluation scripts.
- `models/`: Artifact storage for checkpoints and exports.

## Usage

### Training
Configure your hyperparameters in `ml/configs/training_config.yaml` and run:
```bash
make ml-train
```
This will:
- Train the model using the specified dataset.
- Export the best weights to `ml/models/exports/best.pt`.
- **Automatically** copy the best weights to `backend/data/models/best.pt`.

### Evaluation
To evaluate the current exported model:
```bash
.venv/bin/python ml/training/evaluate.py
```

## Code Standards
- **Linting**: Ruff and MyPy (Strict).
- **Formatting**: Black.
- Run `make lint` and `make format` from the root to ensure compliance.
