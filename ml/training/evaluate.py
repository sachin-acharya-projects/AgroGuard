import os

from ultralytics import YOLO


def evaluate_model(model_path: str = "models/exports/best.pt") -> None:
    """
    Evaluation script for the trained AgroGuard model.
    """
    if not os.path.exists(model_path):
        print(f"Model not found at {model_path}")
        return

    model = YOLO(model_path)
    metrics = model.val()

    print(f"Top-1 Accuracy: {metrics.top1:.4f}")
    print(f"Top-5 Accuracy: {metrics.top5:.4f}")


if __name__ == "__main__":
    # If exports/best.pt doesn't exist, try looking in checkpoints
    # This is just a helper for local development
    evaluate_model()
