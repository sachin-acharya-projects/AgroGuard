from typing import Annotated, cast

from fastapi import APIRouter, File, HTTPException, UploadFile, status

from app.core.logger import logger
from app.schemas.prediction import CropDiseaseMetadata, PredictionResult
from app.services.inference_service import inference_service

router = APIRouter()


@router.post("/predict", response_model=PredictionResult)
async def predict_disease(
    image: Annotated[UploadFile, File(...)],
) -> PredictionResult:
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
            detail="Only images are allowed",
        )

    try:
        prediction = await inference_service.predict(image)
        if prediction is None:
            return PredictionResult(
                status=False, message="Cannot predict the disease in the image."
            )

        if "error" in prediction:
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail=cast(str, prediction["error"]),
            )

        # The prediction here might be a dict,
        # Pydantic will validate it against CropDiseaseMetadata.
        # We cast it for MyPy.
        return PredictionResult(status=True, data=cast(CropDiseaseMetadata, prediction))
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Prediction error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Internal server error",
        ) from e
