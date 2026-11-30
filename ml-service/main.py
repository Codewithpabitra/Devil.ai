from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware

import shutil
import os
import uuid
import base64
from io import BytesIO

from model import predict


app = FastAPI()


# --------------------------------------------------
# CORS
# --------------------------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# Temporary upload directory
# --------------------------------------------------

TEMP_DIR = "temp_uploads"

os.makedirs(TEMP_DIR, exist_ok=True)


# --------------------------------------------------
# Health check
# --------------------------------------------------

@app.get("/")
def root():
    return {
        "status": "Devil.ai ML service running"
    }


# --------------------------------------------------
# Deepfake detection
# --------------------------------------------------

@app.post("/detect")
async def detect(
    file: UploadFile = File(...)
):

    file_path = os.path.join(
        TEMP_DIR,
        f"{uuid.uuid4()}_{file.filename}"
    )

    # Save uploaded image
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(
            file.file,
            buffer
        )

    try:

        # Run ML model
        result, heatmap_image = predict(
            file_path
        )

        # Convert heatmap to PNG
        buffer = BytesIO()

        heatmap_image.save(
            buffer,
            format="PNG"
        )

        # Base64 encode
        heatmap_base64 = base64.b64encode(
            buffer.getvalue()
        ).decode("utf-8")

        result["heatmap"] = heatmap_base64

        return result

    finally:

        # Always delete uploaded image
        if os.path.exists(file_path):
            os.remove(file_path)