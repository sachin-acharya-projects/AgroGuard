import logging
import sys
from logging import Logger

from app.core.config import settings


def setup_logger() -> Logger:
    logging.basicConfig(
        level=settings.LOG_LEVEL,
        format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
        stream=sys.stdout,
    )
    return logging.getLogger("AgroGuard")


logger = setup_logger()
