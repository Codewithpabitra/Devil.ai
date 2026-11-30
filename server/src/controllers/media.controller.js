const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs");
const { generateFileHash } = require("../utils/hash");
const Analysis = require("../models/Analysis");

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || "http://localhost:8000";

// POST /api/media/upload
exports.uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;
    const fileHash = generateFileHash(filePath);

    const formData = new FormData();
    formData.append("file", fs.createReadStream(filePath));

    const mlResponse = await axios.post(`${ML_SERVICE_URL}/detect`, formData, {
      headers: formData.getHeaders(),
    });

    const { result, confidence, heatmap } = mlResponse.data;

    const analysis = await Analysis.create({
      user: req.user._id,
      fileName: req.file.originalname,
      fileType: "image",
      result,
      confidence,
      fileHash,
      heatmap,
    });

    res.status(201).json(analysis);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Analysis failed", error: error.message });
  }
};
