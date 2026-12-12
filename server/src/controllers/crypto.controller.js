const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const sharp = require("sharp");
const { encryptBuffer, decryptBuffer } = require("../utils/aes");
const { hashBuffer } = require("../utils/hash");
const { bytesToNoiseImage, noiseImageToBytes, detectExt, isPng } = require("../utils/imageCipher");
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

    // Vault keeps only the ciphertext, never the key or the plain file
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

    // Images are returned as a noise-looking PNG; other files as .enc
    if (req.file.mimetype.startsWith("image/")) {
      let aspect = 1;
      try {
        const meta = await sharp(original).metadata();
        if (meta.width && meta.height) aspect = meta.width / meta.height;
      } catch {}
      const noise = await bytesToNoiseImage(encrypted, aspect);
      res.setHeader("Content-Type", "image/png");
      return res.send(noise);
    }

    res.setHeader("Content-Type", "application/octet-stream");
    res.send(encrypted);
  } catch (error) {
    res.status(500).json({ message: "Encryption failed", error: error.message });
  } finally {
    cleanupUpload(req);
  }
};

// POST /api/crypto/decrypt  (accepts a noise PNG or a raw .enc file)
exports.decryptFile = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    const { secretKey } = req.body;
    if (!secretKey) return res.status(400).json({ message: "Secret key is required" });

    const uploaded = fs.readFileSync(req.file.path);
    const encrypted = isPng(uploaded) ? await noiseImageToBytes(uploaded) : uploaded;
    const decrypted = decryptBuffer(encrypted, secretKey);

    res.setHeader("Content-Type", "application/octet-stream");
    res.setHeader("X-Detected-Ext", detectExt(decrypted));
    res.send(decrypted);
  } catch (error) {
    res.status(400).json({ message: "Decryption failed: wrong key or corrupted file" });
  } finally {
    cleanupUpload(req);
  }
};