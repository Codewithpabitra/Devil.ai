import os
import shutil
import traceback
import uuid

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from model import predict, MODEL_SOURCE, FACE_DETECTION

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

TEMP_DIR = "temp_uploads"
os.makedirs(TEMP_DIR, exist_ok=True)


@app.get("/")
def root():
    return {
        "status": "Devil.ai ML service running",
        "model": MODEL_SOURCE,
        "faceDetection": FACE_DETECTION,
    }


# plain `def` so FastAPI runs the heavy model call in a worker thread
@app.post("/detect")
def detect(file: UploadFile = File(...)):
    suffix = os.path.splitext(file.filename or "")[1].lower()
    if suffix not in {".jpg", ".jpeg", ".png", ".webp"}:
        suffix = ".jpg"

    path = os.path.join(TEMP_DIR, f"{uuid.uuid4()}{suffix}")
    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    try:
        return predict(path)
    except Exception:
        traceback.print_exc()
        raise HTTPException(status_code=400, detail="Could not process the image")
    finally:
        if os.path.exists(path):
            os.remove(path)