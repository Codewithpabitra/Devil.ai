# Devil.ai --- ML Service Documentation

> **Service:** Devil.ai image-based deepfake detection\
> **Component:** `ml-service`\
> **API framework:** FastAPI\
> **Model:** Locally fine-tuned Vision Transformer (ViT) image
> classifier\
> **Status:** Local inference API verified

This document explains how the ML service is structured, configured,
started, tested, and integrated with the Devil.ai application. It is
intended as a handover and maintenance reference.

------------------------------------------------------------------------

## 1. What this service does

The ML service exposes an HTTP API that accepts an image and returns a
classification result from the locally saved ViT model.

The current inference flow is:

1.  A client uploads an image to `POST /detect`.
2.  FastAPI saves the upload temporarily in `temp_uploads/`.
3.  `model.py` opens the image, converts it to RGB, and preprocesses it
    with the saved ViT image processor.
4.  The model calculates class probabilities for `fake` and `real`.
5.  The service applies the configured confidence thresholds.
6.  FastAPI returns a JSON response and removes the temporary upload.

**Important:** This is an image classifier, not proof of authenticity. A
prediction is a model estimate. In particular, `Uncertain` means neither
class reached its configured threshold. Model accuracy and
generalization on images from the open web still need separate
evaluation.

## 2. Project structure

The relevant service files are expected to look like this:

``` text
ml-service/
├── main.py                 # FastAPI application and /detect endpoint
├── model.py                # Model loading, preprocessing, inference, thresholds
├── requirements.txt        # Python dependencies (if maintained in this project)
├── venv/                   # Local virtual environment; do not commit
├── devil_detector/         # Saved trained model and processor files
│   ├── config.json
│   ├── model.safetensors
│   ├── preprocessor_config.json
│   └── thresholds.json     # Calibrated thresholds, if present
└── temp_uploads/           # Temporary uploaded images; do not commit
```

The exact contents of `devil_detector/` depend on the model export. Keep
the model files and processor configuration together. `model.py` loads
both from this local directory.

### Important paths and settings

`model.py` derives the model directory from the location of the Python
file:

``` python
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "devil_detector")
```

This avoids relying on the terminal's current working directory when
locating the model.

The module also exposes:

``` python
MODEL_SOURCE = MODEL_DIR
FACE_DETECTION = False
```

`MODEL_SOURCE` is displayed by the root endpoint. `FACE_DETECTION` is
currently informational metadata: the current pipeline processes the
**full image** and does not perform face detection or face cropping.

## 3. Requirements

Use the Python environment and dependency versions that are known to
work with this project. The development environment used during
verification was:

-   Windows 11
-   Python 3.14.6
-   PyTorch 2.12.1 CPU build
-   Transformers
-   Pillow
-   FastAPI
-   Uvicorn
-   `python-multipart` (required by FastAPI file uploads)

The exact versions in your `requirements.txt` should be treated as the
project's dependency record. If the file is missing or incomplete,
install the packages required by the imports and API:

``` powershell
.\venv\Scripts\python.exe -m pip install fastapi "uvicorn[standard]" python-multipart pillow torch transformers
```

If you use a different environment, replace the interpreter path
accordingly.

### TorchVision note

In the verified Windows environment, importing TorchVision failed
because Windows Application Control blocked its native extension.
TorchVision was removed from that virtual environment, while PyTorch
remained installed.

The service still loaded and ran because Transformers fell back to its
PIL image processor implementation:

``` text
ViTImageProcessor requires torchvision (not installed);
falling back to ViTImageProcessorPil for backward compatibility.
```

This warning did **not** prevent model loading or inference in the
tested setup. Do not weaken Windows security controls just to remove the
warning. If the environment or Transformers version changes, verify the
processor behavior again.

## 4. Configuration and model files

### Model directory

By default, the service expects the trained model at:

``` text
ml-service/devil_detector/
```

If the directory does not exist, importing `model.py` raises
`FileNotFoundError`.

The saved model directory must contain the model weights and
configuration, plus the processor configuration required by
`ViTImageProcessor.from_pretrained()`.

### Class labels

`model.py` reads the class labels from the model configuration
(`model.config.id2label`) and finds the indexes whose labels contain
`fake` and `real`.

The model used during the current verification reported:

``` python
{0: "fake", 1: "real"}
```

The implementation does not assume those indexes are fixed; it resolves
them from the saved configuration. Make sure the model configuration
continues to use labels containing `fake` and `real`.

### Confidence thresholds

The code starts with default values:

``` python
FAKE_THRESHOLD = 0.75
REAL_THRESHOLD = 0.75
```

If `devil_detector/thresholds.json` exists, its values override the
defaults. The current file used during testing contained:

``` json
{
  "fake_threshold": 0.81,
  "real_threshold": 0.82
}
```

These values are probabilities from 0 to 1. The API displays scores as
percentages.

Do not change thresholds simply to force an image into `Real` or
`Deepfake Detected`. Threshold changes should be based on validation
data and an explicit precision/recall trade-off. The thresholds affect
the decision label; they do not retrain or improve the model itself.

## 5. Running the service locally

Open PowerShell in the `ml-service` directory.

### Start the API

``` powershell
.\venv\Scripts\python.exe -m uvicorn main:app --reload
```

Expected startup messages include:

``` text
Uvicorn running on http://127.0.0.1:8000
Application startup complete.
```

Keep this terminal open while testing. Stop the server with `Ctrl+C`.

`--reload` is useful during development. For production, run behind an
appropriate production deployment setup and do not rely on the
development reload server.

### API documentation

Once the server is running, open:

-   Swagger UI: <http://127.0.0.1:8000/docs>
-   OpenAPI schema: <http://127.0.0.1:8000/openapi.json>
-   Root status endpoint: <http://127.0.0.1:8000/>

## 6. API reference

### `GET /`

Returns basic service metadata.

Example response (the model path will differ by machine):

``` json
{
  "status": "Devil.ai ML service running",
  "model": "E:\\path\\to\\ml-service\\devil_detector",
  "faceDetection": false
}
```

### `POST /detect`

Accepts one image as a multipart form upload.

**Request**

-   Content type: `multipart/form-data`
-   Form field: `file`
-   Supported filename extensions: `.jpg`, `.jpeg`, `.png`, `.webp`

The current code changes an unsupported or missing filename suffix to
`.jpg`; this is not a full content-type or file-signature validation.
The actual image must still be readable by Pillow.

**Successful response**

The response contains:

``` json
{
  "result": "Deepfake Detected",
  "confidence": 96.3,
  "scores": {
    "real": 3.7,
    "deepfake": 96.3
  }
}
```

This is an example response shape and sample values, not a guaranteed
result for every image.

Response fields:

  -----------------------------------------------------------------------
  Field                   Type                    Meaning
  ----------------------- ----------------------- -----------------------
  `result`                string                  `Real`,
                                                  `Deepfake Detected`, or
                                                  `Uncertain`

  `confidence`            number                  Percentage score for
                                                  the selected result;
                                                  for `Uncertain`, the
                                                  higher class score

  `scores.real`           number                  Model probability for
                                                  the real class, as a
                                                  percentage

  `scores.deepfake`       number                  Model probability for
                                                  the fake class, as a
                                                  percentage
  -----------------------------------------------------------------------

The two class scores are produced by softmax and should add to
approximately 100%, allowing for rounding.

**Decision logic**

  Condition                                      Returned result
  ---------------------------------------------- ---------------------
  Fake probability ≥ fake threshold              `Deepfake Detected`
  Otherwise, real probability ≥ real threshold   `Real`
  Neither threshold is reached                   `Uncertain`

The fake check runs first. The current calibrated thresholds are 0.81
for fake and 0.82 for real.

**Error response**

If image processing or prediction raises an exception, the endpoint logs
the traceback on the server and returns HTTP 400:

``` json
{
  "detail": "Could not process the image"
}
```

A missing or unreadable file may therefore produce this response. The
current implementation intentionally returns a generic error to the
client rather than exposing the internal traceback.

## 7. Testing the API

### Test from Swagger UI

1.  Start Uvicorn.
2.  Open <http://127.0.0.1:8000/docs>.
3.  Expand `POST /detect`.
4.  Click **Try it out**.
5.  Choose an image file in the `file` field.
6.  Click **Execute**.
7.  Inspect the HTTP status and JSON response.

A successful request should return HTTP `200`.

### Test from PowerShell with Python

With the API running, use a second PowerShell terminal:

``` powershell
.\venv\Scripts\python.exe -c "import requests; f=open('fake_test.png','rb'); r=requests.post('http://127.0.0.1:8000/detect', files={'file':('fake_test.png',f,'image/png')}); f.close(); print(r.status_code); print(r.json())"
```

This command requires the `requests` package. Alternatively, install it
in the virtual environment:

``` powershell
.\venv\Scripts\python.exe -m pip install requests
```

### Test the model directly (without HTTP)

``` powershell
.\venv\Scripts\python.exe -c "from model import predict; print(predict('fake_test.png'))"
```

This is useful for distinguishing model/inference problems from
API/upload problems.

## 8. Current implementation details

### Image preprocessing

The current inference path:

-   Opens the uploaded image using Pillow.
-   Converts it to RGB.
-   Passes the full image to the saved `ViTImageProcessor`.
-   Requests PyTorch tensors with `return_tensors="pt"`.
-   Runs the model under `torch.inference_mode()`.

The inference preprocessing is intended to match the full-image
preprocessing used during training. No face detector or face crop is
used in this version.

### Model loading

The model and processor are loaded once when `model.py` is imported:

``` python
processor = ViTImageProcessor.from_pretrained(MODEL_DIR)
model = ViTForImageClassification.from_pretrained(MODEL_DIR)
model.eval()
```

This avoids reloading the model for every request. The model is
currently loaded on the default device (CPU in the verified
environment).

### Temporary upload handling

`main.py` creates a unique filename using `uuid.uuid4()` and writes the
uploaded file under `temp_uploads/`. A `finally` block removes the
temporary file after prediction, whether prediction succeeds or fails.

## 9. Current verification status

The following have been verified in the local Windows development
environment:

-   The saved ViT model loads successfully; the Transformers log showed
    all 200 weight tensors loaded.
-   `model.MODEL_SOURCE` resolves to the local `devil_detector`
    directory.
-   `model.FACE_DETECTION` is `False`.
-   Direct image inference returned a JSON-compatible Python dictionary.
-   Uvicorn started and completed application startup.
-   Swagger UI (`/docs`) and the OpenAPI schema loaded successfully.
-   Two `POST /detect` requests returned HTTP `200 OK`.

This verifies that the local upload-to-inference API pipeline works. It
does **not** establish production readiness or reliable real-world
detection accuracy.

## 10. Known limitations and follow-up work

### Accuracy and generalization are not yet fully validated

The model was trained using the
`ThinothW/Deepfake-Identity-Isolated-Dataset-PreP` dataset. The training
work recorded a test accuracy of approximately 91.12%, but this figure
must be checked against the final model artifact, exact test split, and
training report before being presented as a verified production metric.

An image of Virat Kohli found through Google received these scores in
one local test:

``` json
{
  "result": "Uncertain",
  "confidence": 72.36,
  "scores": {
    "real": 27.64,
    "deepfake": 72.36
  }
}
```

This is a single sample and its ground truth was not independently
verified. It is not enough to conclude that the image is real or fake,
or to estimate the model's false-positive rate.

Before making accuracy claims, evaluate on a separate, labelled dataset
that represents expected real-world inputs. Track at least:

-   Confusion matrix
-   Precision and recall for both classes
-   False-positive rate on genuine images
-   False-negative rate on manipulated images
-   Performance by image source, compression, resolution, and
    manipulation type
-   The percentage of predictions returned as `Uncertain`

Do not lower thresholds merely to make sample images receive a confident
label.

### API hardening still needed before public deployment

The current `main.py` is a development implementation. Before exposing
it publicly, consider:

-   Restricting `allow_origins=["*"]` to the actual frontend origin(s).
-   Enforcing an upload-size limit.
-   Validating actual image content and decoding safely, not only the
    filename extension.
-   Handling malformed, oversized, and decompression-bomb images.
-   Adding request timeouts, rate limiting, and authentication if
    appropriate.
-   Using a controlled temporary directory and ensuring cleanup on every
    path.
-   Avoiding detailed exception traces in public logs.
-   Adding structured logging and monitoring.
-   Configuring deployment workers carefully; each worker may load its
    own copy of the model and consume additional memory.
-   Using HTTPS and an appropriate production ASGI deployment
    configuration.

## 11. Troubleshooting

  ----------------------------------------------------------------------------------
  Symptom                                        Likely explanation / next check
  ---------------------------------------------- -----------------------------------
  `FileNotFoundError: Trained model not found`   Confirm `devil_detector/` exists
                                                 beside `model.py` and contains the
                                                 exported model files.

  `ImportError` for `MODEL_SOURCE` or            Confirm both module-level variables
  `FACE_DETECTION`                               are defined in `model.py`.

  Transformers reports missing TorchVision       In the verified environment, the
                                                 PIL fallback worked. Confirm model
                                                 loading and inference rather than
                                                 treating the warning alone as a
                                                 failure.

  Uvicorn reports address already in use         Stop the other server process or
                                                 use a different port, then open the
                                                 matching URL.

  `POST /detect` returns HTTP 400                Check the server terminal
                                                 traceback, file readability, and
                                                 supported image format.

  `POST /detect` returns HTTP 200 but result is  This is a valid model response when
  `Uncertain`                                    neither class reaches its
                                                 threshold.

  Model loading is slow                          The model is loaded at application
                                                 startup. Avoid reloading it inside
                                                 `predict()` or on every request.
  ----------------------------------------------------------------------------------

## 12. Useful commands

Run these from the `ml-service` directory:

``` powershell
# Check Python version
.\venv\Scripts\python.exe --version

# Check key installed packages
.\venv\Scripts\python.exe -m pip show torch transformers fastapi uvicorn pillow

# Verify model metadata exports
.\venv\Scripts\python.exe -c "import model; print(model.MODEL_SOURCE); print(model.FACE_DETECTION)"

# Run direct inference
.\venv\Scripts\python.exe -c "from model import predict; print(predict('fake_test.png'))"

# Start the API
.\venv\Scripts\python.exe -m uvicorn main:app --reload
```

------------------------------------------------------------------------

## 13. Maintenance notes

-   Keep `main.py` responsible for HTTP concerns: receiving uploads,
    temporary file handling, status codes, and API responses.
-   Keep `model.py` responsible for loading the model, preprocessing,
    inference, and classification decisions.
-   Keep the saved model and processor configuration in sync. If the
    model is retrained or exported again, replace the model artifacts as
    one consistent set.
-   Re-run direct inference tests after changing model files,
    Transformers, PyTorch, or preprocessing.
-   Re-test `POST /detect` after changing the API or inference function.
-   Keep secrets, virtual environments, temporary uploads, caches, and
    large generated artifacts out of version control unless the
    repository intentionally uses a separate model-artifact strategy.

## 14. Quick reference

  -----------------------------------------------------------------------
  Item                                Current value
  ----------------------------------- -----------------------------------
  Service name                        Devil.ai ML service

  Framework                           FastAPI

  Model architecture                  Vision Transformer (ViT)

  Model location                      `./devil_detector/`

  Inference input                     Full RGB image

  Face detection                      Disabled (`False`)

  API health route                    `GET /`

  Prediction route                    `POST /detect`

  Local base URL                      `http://127.0.0.1:8000`

  Interactive API docs                `http://127.0.0.1:8000/docs`

  Fake threshold (current file)       `0.81`

  Real threshold (current file)       `0.82`

  Current local verification          Startup, Swagger, direct inference,
                                      and two HTTP 200 predictions
  -----------------------------------------------------------------------

------------------------------------------------------------------------

**End of documentation.**
