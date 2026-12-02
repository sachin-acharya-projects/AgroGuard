from typing import Optional

from pydantic import BaseModel


class CropDiseaseMetadata(BaseModel):
    disease: str
    species: str
    descriptions: dict[str, str]
    treatments: dict[str, str]
    confidence: float


class PredictionResult(BaseModel):
    status: bool
    message: Optional[str] = None
    data: Optional[CropDiseaseMetadata] = None
