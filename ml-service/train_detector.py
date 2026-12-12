import io
import json
import random
import shutil
from pathlib import Path

import numpy as np
import torch
from PIL import Image, ImageFilter
from datasets import load_dataset, Image as HFImage
from torchvision import transforms
from transformers import (
    AutoImageProcessor,
    AutoModelForImageClassification,
    Trainer,
    TrainingArguments,
)

# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

DATASET = "ThinothW/Deepfake-Identity-Isolated-Dataset-PreP"
BASE_MODEL = "prithivMLmods/Deep-Fake-Detector-v2-Model"

OUT_DIR = "devil_detector"
CHECKPOINT_DIR = "checkpoints"

MAX_TRAIN = 30000
MAX_EVAL = 5000
MAX_TEST = 10000

EPOCHS = 2
BATCH = 32
LR = 2e-5
SEED = 42
SIZE = 224

TARGET_PRECISION = 0.95

# Dataset label mapping:
# 0 = fake
# 1 = real

random.seed(SEED)
np.random.seed(SEED)
torch.manual_seed(SEED)

if torch.cuda.is_available():
    torch.cuda.manual_seed_all(SEED)

# --------------------------------------------------
# LOAD DATASET
# --------------------------------------------------

print("\nLoading dataset...")

ds = load_dataset(DATASET)

print(ds)

columns = ds["train"].features

img_col = next(
    key for key, value in columns.items()
    if isinstance(value, HFImage)
)

label_col = (
    "label"
    if "label" in columns
    else next(key for key in columns if key != img_col)
)

print("\nImage column:", img_col)
print("Label column:", label_col)
print("Label information:", columns[label_col])

print("\nExpected labels: 0 = fake, 1 = real")

# --------------------------------------------------
# IMAGE PROCESSING
# --------------------------------------------------

processor = AutoImageProcessor.from_pretrained(BASE_MODEL)

normalize = transforms.Normalize(
    mean=processor.image_mean,
    std=processor.image_std,
)


def random_jpeg(image, probability=0.3):
    """Apply random JPEG compression."""

    if random.random() < probability:
        buffer = io.BytesIO()

        image.save(
            buffer,
            format="JPEG",
            quality=random.randint(40, 95),
        )

        buffer.seek(0)

        image = Image.open(buffer).convert("RGB")

    return image


def random_blur(image, probability=0.15):
    """Apply slight random blur."""

    if random.random() < probability:
        radius = random.uniform(0.3, 1.5)

        image = image.filter(
            ImageFilter.GaussianBlur(radius=radius)
        )

    return image


# Training transformations
train_tf = transforms.Compose([
    transforms.Lambda(
        lambda image: random_blur(
            random_jpeg(image.convert("RGB"))
        )
    ),
    transforms.Resize((SIZE, SIZE)),
    transforms.RandomHorizontalFlip(),
    transforms.ColorJitter(
        brightness=0.15,
        contrast=0.15,
        saturation=0.1,
    ),
    transforms.ToTensor(),
    normalize,
])

# Validation and testing transformations
# No random augmentation here.
eval_tf = transforms.Compose([
    transforms.Resize((SIZE, SIZE)),
    transforms.ToTensor(),
    normalize,
])


def make_transform(transform):
    def apply_transform(batch):
        images = batch[img_col]

        pixel_values = [
            transform(image.convert("RGB"))
            for image in images
        ]

        return {
            "pixel_values": pixel_values,
            "labels": batch[label_col],
        }

    return apply_transform


# --------------------------------------------------
# PREPARE DATA SPLITS
# --------------------------------------------------

def get_subset(split, size):
    dataset = ds[split].shuffle(seed=SEED)

    return dataset.select(
        range(min(size, len(dataset)))
    )


print("\nPreparing dataset splits...")

train_ds = get_subset("train", MAX_TRAIN)
val_ds = get_subset("validation", MAX_EVAL)
test_ds = get_subset("test", MAX_TEST)

# Check labels before training
for split_name, dataset in [
    ("train", train_ds),
    ("validation", val_ds),
    ("test", test_ds),
]:
    labels = set(dataset[label_col])

    if not labels.issubset({0, 1}):
        raise ValueError(
            f"Unexpected labels in {split_name}: {labels}. "
            "Expected only 0 (fake) and 1 (real)."
        )

    print(f"{split_name}: {len(dataset)} images | labels: {labels}")


train_ds.set_transform(make_transform(train_tf))
val_ds.set_transform(make_transform(eval_tf))
test_ds.set_transform(make_transform(eval_tf))

# --------------------------------------------------
# LOAD MODEL
# --------------------------------------------------

print("\nLoading pretrained model...")

model = AutoModelForImageClassification.from_pretrained(
    BASE_MODEL,
    num_labels=2,
    id2label={
        0: "fake",
        1: "real",
    },
    label2id={
        "fake": 0,
        "real": 1,
    },
    ignore_mismatched_sizes=True,
)

# Explicitly initialize a fresh classification head.
# This prevents an old classifier's label mapping
# from being reused.

if isinstance(
    getattr(model, "classifier", None),
    torch.nn.Linear,
):
    model.classifier = torch.nn.Linear(
        model.classifier.in_features,
        2,
    )

elif isinstance(
    getattr(model, "score", None),
    torch.nn.Linear,
):
    model.score = torch.nn.Linear(
        model.score.in_features,
        2,
    )

model.config.id2label = {
    0: "fake",
    1: "real",
}

model.config.label2id = {
    "fake": 0,
    "real": 1,
}

print("Model loaded successfully.")
print("Labels:", model.config.id2label)

# --------------------------------------------------
# DATA COLLATOR
# --------------------------------------------------

def collate(batch):
    return {
        "pixel_values": torch.stack([
            item["pixel_values"]
            for item in batch
        ]),
        "labels": torch.tensor([
            item["labels"]
            for item in batch
        ], dtype=torch.long),
    }


# --------------------------------------------------
# EVALUATION METRICS
# --------------------------------------------------

def compute_metrics(prediction):
    logits = prediction.predictions

    if isinstance(logits, tuple):
        logits = logits[0]

    labels = prediction.label_ids
    predictions = logits.argmax(axis=-1)

    true_fake = labels == 0
    predicted_fake = predictions == 0

    tp = np.sum(true_fake & predicted_fake)
    fp = np.sum(~true_fake & predicted_fake)
    fn = np.sum(true_fake & ~predicted_fake)

    precision = tp / max(tp + fp, 1)
    recall = tp / max(tp + fn, 1)

    f1 = (
        2 * precision * recall
        / max(precision + recall, 1e-9)
    )

    return {
        "accuracy": float(
            np.mean(predictions == labels)
        ),
        "precision_fake": float(precision),
        "recall_fake": float(recall),
        "f1": float(f1),
    }


# --------------------------------------------------
# TRAINING ARGUMENTS
# --------------------------------------------------

args = TrainingArguments(
    output_dir=CHECKPOINT_DIR,

    per_device_train_batch_size=BATCH,
    per_device_eval_batch_size=64,

    num_train_epochs=EPOCHS,
    learning_rate=LR,
    weight_decay=0.01,

    lr_scheduler_type="cosine",
    warmup_steps=100,

    eval_strategy="epoch",
    save_strategy="epoch",
    save_total_limit=1,

    load_best_model_at_end=True,
    metric_for_best_model="f1",
    greater_is_better=True,

    fp16=torch.cuda.is_available(),

    dataloader_num_workers=2,

    remove_unused_columns=False,
    report_to="none",

    logging_steps=50,
    seed=SEED,
)

# --------------------------------------------------
# TRAIN
# --------------------------------------------------

trainer = Trainer(
    model=model,
    args=args,
    train_dataset=train_ds,
    eval_dataset=val_ds,
    data_collator=collate,
    compute_metrics=compute_metrics,
)

print("\nStarting training...\n")

trainer.train()

# --------------------------------------------------
# SAVE MODEL
# --------------------------------------------------

print("\nSaving trained model...")

Path(OUT_DIR).mkdir(
    parents=True,
    exist_ok=True,
)

trainer.save_model(OUT_DIR)
processor.save_pretrained(OUT_DIR)

print("Model saved:", OUT_DIR)

# --------------------------------------------------
# GET PREDICTION PROBABILITIES
# --------------------------------------------------

def get_probabilities(dataset):
    output = trainer.predict(dataset)

    logits = output.predictions

    if isinstance(logits, tuple):
        logits = logits[0]

    probabilities = torch.softmax(
        torch.tensor(logits),
        dim=-1,
    ).numpy()

    # Class 0 = fake
    # Class 1 = real

    return probabilities[:, 0], output.label_ids


# --------------------------------------------------
# CALIBRATE THRESHOLDS ON VALIDATION DATA
# --------------------------------------------------

def pick_threshold(
    probabilities,
    is_target,
    target_precision=TARGET_PRECISION,
):
    """
    Find the lowest threshold that reaches the
    requested precision, provided at least 50
    predictions meet that threshold.
    """

    for threshold in np.arange(0.50, 1.00, 0.01):
        selected = probabilities >= threshold

        if selected.sum() < 50:
            continue

        precision = is_target[selected].mean()

        if precision >= target_precision:
            return {
                "threshold": round(float(threshold), 2),
                "precision": float(precision),
                "samples": int(selected.sum()),
                "target_met": True,
            }

    # No threshold reached the requested precision.
    # Use a conservative fallback and report the limitation.
    return {
        "threshold": 0.99,
        "precision": None,
        "samples": 0,
        "target_met": False,
    }


print("\nCalibrating thresholds on validation data...")

val_fake_probs, val_labels = get_probabilities(val_ds)

fake_result = pick_threshold(
    val_fake_probs,
    val_labels == 0,
)

real_result = pick_threshold(
    1 - val_fake_probs,
    val_labels == 1,
)

fake_threshold = fake_result["threshold"]
real_threshold = real_result["threshold"]

threshold_data = {
    "fake_threshold": fake_threshold,
    "real_threshold": real_threshold,
    "target_precision": TARGET_PRECISION,
    "fake_calibration": fake_result,
    "real_calibration": real_result,
}

with open(
    Path(OUT_DIR) / "thresholds.json",
    "w",
) as file:
    json.dump(
        threshold_data,
        file,
        indent=4,
    )

print("\nThreshold results:")
print(json.dumps(threshold_data, indent=4))

if not fake_result["target_met"]:
    print(
        "\nWARNING: Fake threshold did not reach "
        f"{TARGET_PRECISION:.0%} precision."
    )

if not real_result["target_met"]:
    print(
        "\nWARNING: Real threshold did not reach "
        f"{TARGET_PRECISION:.0%} precision."
    )

# --------------------------------------------------
# FINAL EVALUATION ON HELD-OUT TEST DATA
# --------------------------------------------------

print("\nEvaluating on held-out test data...")

test_fake_probs, test_labels = get_probabilities(test_ds)

# Standard classification using 0.5 threshold
test_predictions = np.where(
    test_fake_probs >= 0.5,
    0,
    1,
)

# Confusion matrix
# Rows = actual labels
# Columns = predicted labels
# Order = [fake, real]

confusion_matrix = np.zeros(
    (2, 2),
    dtype=int,
)

for actual, predicted in zip(
    test_labels,
    test_predictions,
):
    confusion_matrix[actual][predicted] += 1

accuracy = np.mean(
    test_predictions == test_labels
)

print("\nTest accuracy:", round(float(accuracy), 4))

print(
    "\nConfusion matrix "
    "(rows = actual, columns = predicted) [fake, real]:"
)

print(confusion_matrix)

# --------------------------------------------------
# EVALUATE UNCERTAIN BAND
# --------------------------------------------------

test_rule = np.where(
    test_fake_probs >= fake_threshold,
    0,
    np.where(
        1 - test_fake_probs >= real_threshold,
        1,
        -1,
    ),
)

decided = test_rule != -1
coverage = decided.mean()

if decided.any():
    decided_accuracy = np.mean(
        test_rule[decided] == test_labels[decided]
    )
else:
    decided_accuracy = 0.0

print("\nUncertain-band evaluation:")
print("Coverage:", f"{coverage:.2%}")
print("Decided images:", int(decided.sum()))
print("Uncertain images:", int((~decided).sum()))
print("Accuracy on decided images:", round(float(decided_accuracy), 4))

# --------------------------------------------------
# SAVE TEST REPORT
# --------------------------------------------------

test_report = {
    "test_accuracy": float(accuracy),
    "coverage": float(coverage),
    "decided_accuracy": float(decided_accuracy),
    "decided_images": int(decided.sum()),
    "uncertain_images": int((~decided).sum()),
    "confusion_matrix": confusion_matrix.tolist(),
}

with open(
    Path(OUT_DIR) / "test_report.json",
    "w",
) as file:
    json.dump(
        test_report,
        file,
        indent=4,
    )

# --------------------------------------------------
# CREATE ZIP
# --------------------------------------------------

print("\nCreating model archive...")

archive_path = shutil.make_archive(
    OUT_DIR,
    "zip",
    OUT_DIR,
)

print("\nTraining completed successfully!")
print("Model folder:", OUT_DIR)
print("Model archive:", archive_path)

# Google Colab download support
try:
    from google.colab import files

    files.download(archive_path)

except ImportError:
    print("Not running in Google Colab.")
    print("ZIP saved locally.")
