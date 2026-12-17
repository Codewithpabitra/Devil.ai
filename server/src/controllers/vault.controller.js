const fs = require("fs");
const path = require("path");
const EncryptedFile = require("../models/EncryptedFile");
const { decryptBuffer } = require("../utils/aes");
const { hashBuffer } = require("../utils/hash");

const VAULT_DIR = path.join(__dirname, "../../vault");
const diskPath = (doc) => path.join(VAULT_DIR, String(doc.user), doc.storedName);

// While locked, the real name is never sent: only a mask plus the extension
const maskName = (name) => "••••••••" + path.extname(name);

// GET /api/vault
exports.listVault = async (req, res) => {
  try {
    const files = await EncryptedFile.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(
      files.map((f) => ({
        _id: f._id,
        maskedName: maskName(f.originalName),
        size: f.size,
        createdAt: f.createdAt,
      }))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/vault/:id/unlock
exports.unlockFile = async (req, res) => {
  try {
    const { secretKey } = req.body;
    if (!secretKey) return res.status(400).json({ message: "Secret key is required" });

    const doc = await EncryptedFile.findOne({ _id: req.params.id, user: req.user._id });
    if (!doc) return res.status(404).json({ message: "File record not found" });

    // 1. is the ciphertext still on disk?
    let encrypted;
    try {
      encrypted = fs.readFileSync(diskPath(doc));
    } catch {
      console.error("[vault] ciphertext missing on disk:", diskPath(doc));
      return res.status(410).json({ message: "The encrypted file is missing on the server, so it cannot be decrypted" });
    }

    // 2. is it intact? (16-byte IV + whole 16-byte blocks)
    if (encrypted.length < 32 || encrypted.length % 16 !== 0) {
      console.error("[vault] ciphertext damaged, size:", encrypted.length);
      return res.status(422).json({ message: "The encrypted file is damaged" });
    }

    // 3. now it really is about the key
    let decrypted;
    try {
      decrypted = decryptBuffer(encrypted, secretKey);
    } catch {
      console.error("[vault] wrong key (padding), key length:", secretKey.length);
      return res.status(400).json({ message: "Wrong key" });
    }
    if (hashBuffer(decrypted) !== doc.fileHash) {
      console.error("[vault] wrong key (hash mismatch), key length:", secretKey.length);
      return res.status(400).json({ message: "Wrong key" });
    }

    res.set({
      "Content-Type": "application/octet-stream",
      "X-Original-Name": encodeURIComponent(doc.originalName),
      "X-Original-Mime": doc.mimeType,
      "X-File-Sha256": doc.fileHash,
    });
    res.send(decrypted);
  } catch (error) {
    console.error("[vault] unlock error:", error);
    res.status(500).json({ message: "Server error while unlocking" });
  }
};

// DELETE /api/vault/:id
exports.deleteFile = async (req, res) => {
  try {
    const doc = await EncryptedFile.findOne({ _id: req.params.id, user: req.user._id });
    if (!doc) return res.status(404).json({ message: "File not found" });
    fs.rmSync(diskPath(doc), { force: true });
    await doc.deleteOne();
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};