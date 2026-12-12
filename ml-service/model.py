import json
import os

import torch
from PIL import Image
from transformers import ViTImageProcessor, ViTForImageClassification

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "devil_detector")

# Model information used by the FastAPI service
MODEL_SOURCE = MODEL_DIR
FACE_DETECTION = False

if not os.path.isdir(MODEL_DIR):
    raise FileNotFoundError(
        f"Trained model not found: {MODEL_DIR}"
    )

# Load the trained model and image processor
processor = ViTImageProcessor.from_pretrained(MODEL_DIR)
model = ViTForImageClassification.from_pretrained(MODEL_DIR)
model.eval()

# Identify class indexes from the saved model configuration
labels = {
    int(index): str(label).lower()
    for index, label in model.config.id2label.items()
}

FAKE_IDX = next(
    index for index, label in labels.items()
    if "fake" in label
)

REAL_IDX = next(
    index for index, label in labels.items()
    if "real" in label
)

# Default confidence thresholds
FAKE_THRESHOLD = 0.75
REAL_THRESHOLD = 0.75

# Load calibrated thresholds if available
threshold_file = os.path.join(MODEL_DIR, "thresholds.json")

if os.path.exists(threshold_file):
    with open(threshold_file, "r") as file:
        thresholds = json.load(file)

    FAKE_THRESHOLD = thresholds.get(
        "fake_threshold",
        FAKE_THRESHOLD,
    )

    REAL_THRESHOLD = thresholds.get(
        "real_threshold",
        REAL_THRESHOLD,
    )


@torch.inference_mode()
def predict(image_path: str):
    image = Image.open(image_path).convert("RGB")

    # Keep inference preprocessing consistent with training
    inputs = processor(
        images=image,
        return_tensors="pt",
    )

    outputs = model(**inputs)

    probabilities = torch.softmax(
        outputs.logits[0],
        dim=-1,
    )

    fake_probability = float(probabilities[FAKE_IDX])
    real_probability = float(probabilities[REAL_IDX])

    if fake_probability >= FAKE_THRESHOLD:
        result = "Deepfake Detected"
        confidence = fake_probability

    elif real_probability >= REAL_THRESHOLD:
        result = "Real"
        confidence = real_probability

    else:
        result = "Uncertain"
        confidence = max(
            fake_probability,
            real_probability,
        )

    return {
        "result": result,
        "confidence": round(confidence * 100, 2),
        "scores": {
            "real": round(real_probability * 100, 2),
            "deepfake": round(fake_probability * 100, 2),
        },
    }
