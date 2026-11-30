from transformers import AutoImageProcessor, AutoModelForImageClassification
import torch
from PIL import Image
import numpy as np
import matplotlib.cm as cm
import math

MODEL_NAME = "prithivMLmods/Deep-Fake-Detector-v2-Model"

# --------------------------------------------------
# Load model
# --------------------------------------------------

processor = AutoImageProcessor.from_pretrained(MODEL_NAME)

model = AutoModelForImageClassification.from_pretrained(
    MODEL_NAME,
    output_attentions=True
)

model.eval()


# --------------------------------------------------
# Prediction
# --------------------------------------------------

def predict(image_path: str):
    image = Image.open(image_path).convert("RGB")
    image.thumbnail((1024, 1024))

    # Preprocess image
    inputs = processor(
        images=image,
        return_tensors="pt"
    )

    # Model inference
    with torch.inference_mode():
        outputs = model(**inputs)

    # --------------------------------------------------
    # Probabilities
    # --------------------------------------------------

    logits = outputs.logits[0]
    probabilities = torch.softmax(logits, dim=-1)

    id2label = model.config.id2label

    scores = {
        id2label[i].lower(): float(probabilities[i])
        for i in range(len(probabilities))
    }

    print("SCORES:", scores)

    fake_score = scores.get("deepfake", 0.0)

    real_score = scores.get(
        "realism",
        scores.get("real", 0.0)
    )

    # --------------------------------------------------
    # Classification
    # --------------------------------------------------

    # Don't blindly call 55% "deepfake".
    # Use an uncertainty region.

    if fake_score >= 0.75:
        result = "Deepfake"
        confidence = fake_score

    elif real_score >= 0.75:
        result = "Likely Real"
        confidence = real_score

    else:
        result = "Uncertain"
        confidence = max(fake_score, real_score)

    # --------------------------------------------------
    # Attention heatmap
    # --------------------------------------------------

    heatmap_image = generate_attention_heatmap(
        image,
        outputs.attentions
    )

    result_data = {
        "result": result,
        "confidence": round(confidence * 100, 2),

        "scores": {
            "real": round(real_score * 100, 2),
            "deepfake": round(fake_score * 100, 2)
        },

        "analysis": {
            "type": "Attention Heatmap",
            "description": (
                "The heatmap shows image regions that received "
                "higher model attention during classification. "
                "It is an analysis visualization and does not "
                "prove that a specific region was manipulated."
            )
        }
    }

    return result_data, heatmap_image


# --------------------------------------------------
# Attention Rollout
# --------------------------------------------------

def generate_attention_heatmap(
    original_image: Image.Image,
    attentions
):
    """
    Generates an attention rollout heatmap.

    Instead of looking only at the final transformer layer,
    attention from all layers is combined to produce a more
    stable visualization.
    """

    if attentions is None or len(attentions) == 0:
        return original_image

    # --------------------------------------------------
    # Start with identity matrix
    # --------------------------------------------------

    num_tokens = attentions[0].shape[-1]

    rollout = torch.eye(
        num_tokens,
        device=attentions[0].device
    )

    # --------------------------------------------------
    # Process every transformer layer
    # --------------------------------------------------

    for layer_attention in attentions:

        # Shape:
        # [batch, heads, tokens, tokens]

        attention = layer_attention[0]

        # Average attention across heads
        attention = attention.mean(dim=0)

        # Add residual connection
        attention = attention + torch.eye(
            attention.shape[-1],
            device=attention.device
        )

        # Normalize rows
        attention = attention / attention.sum(
            dim=-1,
            keepdim=True
        )

        # Accumulate attention
        rollout = attention @ rollout

    # --------------------------------------------------
    # CLS token attention
    # --------------------------------------------------

    # Most ViT models use:
    #
    # token 0 = CLS
    # token 1... = image patches

    cls_attention = rollout[0, 1:]

    num_patches = cls_attention.shape[0]

    grid_size = int(math.sqrt(num_patches))

    # If patches aren't square, fallback
    if grid_size * grid_size != num_patches:
        return original_image

    # --------------------------------------------------
    # Convert to 2D map
    # --------------------------------------------------

    attention_map = cls_attention.reshape(
        grid_size,
        grid_size
    )

    attention_map = attention_map.detach().cpu().numpy()

    # Normalize
    attention_map -= attention_map.min()

    max_value = attention_map.max()

    if max_value > 0:
        attention_map /= max_value

    # --------------------------------------------------
    # Resize attention map
    # --------------------------------------------------

    heatmap = Image.fromarray(
        np.uint8(attention_map * 255)
    )

    heatmap = heatmap.resize(
        original_image.size,
        resample=Image.Resampling.BICUBIC
    )

    heatmap_array = np.asarray(
        heatmap,
        dtype=np.float32
    ) / 255.0

    # --------------------------------------------------
    # Apply colormap
    # --------------------------------------------------

    colored_heatmap = cm.inferno(
        heatmap_array
    )[:, :, :3]

    colored_heatmap = Image.fromarray(
        np.uint8(colored_heatmap * 255)
    )

    # --------------------------------------------------
    # Overlay on original image
    # --------------------------------------------------

    overlay = Image.blend(
        original_image,
        colored_heatmap,
        alpha=0.45
    )

    return overlay