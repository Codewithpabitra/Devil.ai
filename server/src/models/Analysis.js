const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    fileName: {
      type: String,
      required: true,
    },
    fileType: {
      type: String,
      enum: ["image", "video", "audio"],
      required: true,
    },
    result: {
      type: String,
      enum: ["Real", "Deepfake Detected", "Manipulated"],
      required: true,
    },
    confidence: {
      type: Number,
      required: true,
    },
    fileHash: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Analysis", analysisSchema);