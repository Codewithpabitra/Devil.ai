const mongoose = require("mongoose");

const encryptedFileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    originalName: { type: String, required: true },
    mimeType: { type: String, default: "application/octet-stream" },
    size: { type: Number, required: true },       // size of the ORIGINAL file in bytes
    storedName: { type: String, required: true }, // random name of the ciphertext on disk
    fileHash: { type: String, required: true },   // SHA-256 of the ORIGINAL file
  },
  { timestamps: true }
);

module.exports = mongoose.model("EncryptedFile", encryptedFileSchema);