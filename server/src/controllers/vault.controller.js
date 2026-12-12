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
    if (!doc) return res.status(404).json({ message: "File not found" });

    let decrypted;
    try {
      decrypted = decryptBuffer(fs.readFileSync(diskPath(doc)), secretKey);
    } catch {
      return res.status(400).json({ message: "Wrong key or corrupted file" });
    }

    // A wrong key can rarely still produce valid padding; the stored SHA-256 catches that
    if (hashBuffer(decrypted) !== doc.fileHash) {
      return res.status(400).json({ message: "Wrong key or corrupted file" });
    }

    res.set({
      "Content-Type": "application/octet-stream",
      "X-Original-Name": encodeURIComponent(doc.originalName),
      "X-Original-Mime": doc.mimeType,
      "X-File-Sha256": doc.fileHash,
    });
    res.send(decrypted);
  } catch (error) {
    res.status(500).json({ message: "Unlock failed" });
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