import json
import os
from typing import Any, Optional

import numpy as np
from fastapi import UploadFile
from ultralytics import YOLO

from app.core.config import settings
from app.core.logger import logger


class InferenceService:
    def __init__(self) -> None:
        self.model = YOLO(settings.MODEL_PATH)
        self.treatments_path = "data/disease_treatments.json"
        self.treatments: dict[str, Any] = {}
        self._load_treatments()

    def _load_treatments(self) -> None:
        try:
            with open(self.treatments_path) as f:
                data = json.load(f)
                if isinstance(data, dict):
                    self.treatments = data
                else:
                    logger.error("Treatments data is not a dictionary")
        except Exception as e:
            logger.error(f"Failed to load treatments: {e}")
            self.treatments = {}

    async def predict(self, file: UploadFile) -> Optional[dict[str, Any]]:
        # In a real app, we'd save this to a temp file or process in memory
        temp_path = f"data/cache/{file.filename}"
        os.makedirs("data/cache", exist_ok=True)

        with open(temp_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)

        try:
            results = self.model(temp_path)
            for result in results:
                # Use result.probs if it's a classification model
                if result.probs is not None:
                    probs = result.probs.data.tolist()
                    names = result.names
                    max_prob_index = np.argmax(probs)
                    confidence = float(probs[max_prob_index])

                    if confidence < 0.7:
                        return None

                    disease_id = names[max_prob_index]
                    if "Invalid" in disease_id:
                        return {"error": "Invalid leaf image"}

                    # Explicitly ensure it's a dict for MyPy
                    res = self.treatments.get(str(disease_id))
                    if isinstance(res, dict):
                        # Create a copy to avoid modifying the cached data
                        output = res.copy()
                        output["confidence"] = confidence
                        return output
                return None
        finally:
            if os.path.exists(temp_path):
                os.remove(temp_path)
        return None


inference_service = InferenceService()
