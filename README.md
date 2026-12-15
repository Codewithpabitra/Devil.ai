<p align="center">
  <img src="./client/public/favicon.png" width="120" height="100" alt="Devil.ai logo" />
</p>

<h1 align="center">Devil.ai</h1>
<p align="center"><i>This devil protects you from another devils.</i></p>

<p align="center">
  <img src="https://img.shields.io/badge/status-in%20development-orange" alt="status" />
  <img src="https://img.shields.io/badge/stack-MERN%20%2B%20Python-8B5CF6" alt="stack" />
  <a href="https://devil-ai-d0s3.onrender.com" target="_blank" rel="noopener noreferrer">
    <img src="https://img.shields.io/badge/deployment-live-E4123A" alt="deployment" />
  </a>
</p>

---

## The Problem

AI-generated and manipulated media — deepfake videos, doctored images, synthetic faces — are getting harder to tell apart from the real thing, and the tools people have to check are scattered:

- Detection tools tell you if something *looks* fake, but do nothing to help you protect or prove your **own** real media.
- Encryption tools protect a file's privacy but say nothing about whether the *content itself* is authentic.
- There's rarely a way to verify, later, that a piece of media hasn't been tampered with since the moment it was checked.

Devil.ai brings these into one place: **is this real, and can I prove it stays that way.**

## What Devil.ai Does

Devil.ai is a multimedia security and privacy platform that combines:

- **Deepfake detection** — upload an image, get a real-or-fake verdict with a confidence score
- **Explainable AI** — an attention heatmap showing which regions of the image the model focused on to reach its verdict
- **File encryption/decryption** — AES-256 encryption with your own secret key
- **SHA-256 fingerprinting** — every analyzed file gets a unique fingerprint; change a single pixel later, and the fingerprint won't match
- **Analysis history** — a searchable record of every file you've checked

## Unique Features

What sets Devil.ai apart from a plain "upload and detect" tool:

- **Detection + fingerprinting, tied together** — every analysis is hashed and stored, so authenticity can be re-checked against the original later, not just at the moment of upload
- **Attention-based explainability** — instead of a black-box verdict, you see *where* the model looked, via attention rollout on the underlying Vision Transformer
- **One platform for both problems** — authenticity (is it real) and privacy (who can access it) are usually separate tools; Devil.ai treats them as one workflow

## Feature Roadmap

| Feature | Status |
|---|---|
| Auth (register/login, JWT) | ✅ Done |
| Dashboard with stats overview | ✅ Done |
| Image upload & deepfake detection | ✅ Done |
| Confidence score | ✅ Done |
| Explainable AI — attention heatmap | ✅ Done |
| Analysis history with search | ✅ Done |
| AES-256 file encryption/decryption | ✅ Done |
| SHA-256 file fingerprinting | ✅ Done |
| Landing page | ✅ Done |
| Video & audio analysis | 🚧 Planned |
| Downloadable PDF reports | 🚧 Planned |
| Self-watermarking (steganography) for ownership proof | 🚧 Planned |
| Public "verify a link" tool (no login) | 🚧 Planned |
| REST API / webhooks for third-party integration | 🚧 Planned |
| Live deployment | ✅ Done |
| Improved/fine-tuned detection model | 🚧 Planned |

## Known Limitations

- **Detection accuracy:** the current model is a general-purpose pretrained deepfake classifier, not fine-tuned for this project, and shows a bias toward false positives on real images. This is a known, flagged limitation — fine-tuning or swapping to a stronger model is on the roadmap.
- **Image only:** video and audio analysis aren't implemented yet.
- **Local only:** the project is not yet deployed; see the setup guide below to run it locally.

## Tech Stack

**Frontend** — React, Vite, Tailwind CSS, React Router, Axios, lucide-react
**Backend** — Node.js, Express, MongoDB (Mongoose), JWT, bcrypt, Multer, Node's built-in `crypto` (AES-256, SHA-256)
**ML Service** — Python, FastAPI, Hugging Face Transformers, PyTorch, attention rollout for explainability, Matplotlib

## Project Structure

```
devil-ai/
├── client/          React + Vite + Tailwind frontend
├── server/          Node + Express + MongoDB backend
├── ml-service/       Python + FastAPI deepfake detection service
└── README.md
```

## Running It Locally

The project is now live, you can run all three services need to run on your machine locally, in this order: **ML service → Server → Client**.

### Prerequisites

- Node.js (v18+)
- Python (3.10+)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster (or a local MongoDB install)

### 1. Clone the repo

```bash
git clone https://github.com/Codewithpabitra/devil-ai.git
cd devil-ai
```

### 2. Start the ML service

```bash
cd ml-service
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # Mac/Linux

pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

First startup downloads the model weights (~350MB) — this only happens once. Confirm it's running by visiting `http://localhost:8000/docs`.

### 3. Start the server

```bash
cd server
npm install
```

Create a `.env` file in `server/`:

```
MONGO_URI=your_mongodb_atlas_connection_string
PORT=5000
JWT_SECRET=any_long_random_string
ML_SERVICE_URL=http://localhost:8000
```

```bash
npm run dev
```

Confirm you see both "MongoDB connected" and "Server running on port 5000" in the terminal.

### 4. Start the client

```bash
cd client
npm install
```

Create a `.env` file in `client/`:

```
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`) to use the app.

## Author

Built by **Group 22 - [ Arundhuti Jana, Arnabi Mandal, Shreyashi Ghosh, Navneet Kumar Singh ]**
