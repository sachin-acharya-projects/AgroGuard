import os
import shutil

import yaml
from ultralytics import YOLO


def train_model(config_path: str = "configs/training_config.yaml") -> None:
    """
    Main training script for AgroGuard crop disease detection.
    """
    # Load config
    with open(config_path) as f:
        config = yaml.safe_load(f)

    model_type = config.get("model_type", "yolov8n-cls.pt")
    epochs = config.get("epochs", 10)
    imgsz = config.get("imgsz", 224)
    batch = config.get("batch", 16)
    dataset_path = os.path.abspath(config.get("dataset_path", "datasets/splits"))

    # Initialize model
    model = YOLO(model_type)

    # Start training
    print(f"Starting training with {model_type} for {epochs} epochs...")
    results = model.train(
        data=dataset_path,
        epochs=epochs,
        imgsz=imgsz,
        batch=batch,
        project="models/checkpoints",
        name="agro_guard_run",
    )

    # Export the best model
    if results is not None and hasattr(results, "save_dir"):
        print("Exporting best model...")
        best_model_path = os.path.join(str(results.save_dir), "weights", "best.pt")
        if os.path.exists(best_model_path):
            # 1. Export to ml/models/exports
            os.makedirs("models/exports", exist_ok=True)
            shutil.copy(best_model_path, "models/exports/best.pt")
            print("Model exported to ml/models/exports/best.pt")

            # 2. Update backend model
            backend_model_dir = os.path.join("..", "backend", "data", "models")
            os.makedirs(backend_model_dir, exist_ok=True)
            shutil.copy(best_model_path, os.path.join(backend_model_dir, "best.pt"))
            print(f"Backend model updated at {backend_model_dir}/best.pt")
    else:
        print("Training did not produce results object.")


if __name__ == "__main__":
    train_model()
