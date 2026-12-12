const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { encryptBuffer, decryptBuffer } = require("../utils/aes");
const { hashBuffer } = require("../utils/hash");
const EncryptedFile = require("../models/EncryptedFile");

const VAULT_DIR = path.join(__dirname, "../../vault");

const userVaultDir = (userId) => {
  const dir = path.join(VAULT_DIR, String(userId));
  fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const cleanupUpload = (req) => {
  if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
};

// POST /api/crypto/encrypt
exports.encryptFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const { secretKey } = req.body;
    if (!secretKey) return res.status(400).json({ message: "Secret key is required" });

    const original = fs.readFileSync(req.file.path);
    const encrypted = encryptBuffer(original, secretKey);

    // Keep only the ciphertext on the server, never the key or the plain file
    const storedName = `${crypto.randomUUID()}.enc`;
    fs.writeFileSync(path.join(userVaultDir(req.user._id), storedName), encrypted);

    await EncryptedFile.create({
      user: req.user._id,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: original.length,
      storedName,
      fileHash: hashBuffer(original),
    });

    res.setHeader("Content-Type", "application/octet-stream");
    res.send(encrypted);
  } catch (error) {
    res.status(500).json({ message: "Encryption failed", error: error.message });
  } finally {
    cleanupUpload(req);
  }
};

// POST /api/crypto/decrypt  (decrypt a .enc file the user uploads)
exports.decryptFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const { secretKey } = req.body;
    if (!secretKey) return res.status(400).json({ message: "Secret key is required" });

    const decrypted = decryptBuffer(fs.readFileSync(req.file.path), secretKey);

    res.setHeader("Content-Type", "application/octet-stream");
    res.send(decrypted);
  } catch (error) {
    res.status(400).json({ message: "Decryption failed: wrong key or corrupted file" });
  } finally {
    cleanupUpload(req);
  }
};