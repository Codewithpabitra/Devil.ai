from transformers import pipeline

detector = pipeline(
    "image-classification",
    model="prithivMLmods/Deep-Fake-Detector-v2-Model"
)

def predict(image_path: str):
    predictions = detector(image_path)
    print("RAW MODEL OUTPUT:", predictions)

    top = predictions[0]
    label = top["label"].lower()
    confidence = round(top["score"] * 100, 2)

    result = "Real" if "real" in label else "Deepfake Detected"
    return {"result": result, "confidence": confidence}