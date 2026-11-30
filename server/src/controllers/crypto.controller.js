const { encryptBuffer, decryptBuffer } = require("../utils/aes");
const fs = require("fs");

// POST /api/crypto/encrypt
exports.encryptFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const { secretKey } = req.body;
    if (!secretKey) {
      return res.status(400).json({ message: "Secret key is required" });
    }

    const fileBuffer = fs.readFileSync(req.file.path);
    const encrypted = encryptBuffer(fileBuffer, secretKey);

    fs.unlinkSync(req.file.path); // clean up temp upload

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${req.file.originalname}.enc"`,
    );
    res.setHeader("Content-Type", "application/octet-stream");
    res.send(encrypted);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Encryption failed", error: error.message });
  }
};

// POST /api/crypto/decrypt
exports.decryptFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }
    const { secretKey } = req.body;
    if (!secretKey) {
      return res.status(400).json({ message: "Secret key is required" });
    }

    const fileBuffer = fs.readFileSync(req.file.path);
    const decrypted = decryptBuffer(fileBuffer, secretKey);

    fs.unlinkSync(req.file.path);

    const originalName = req.file.originalname.replace(/\.enc$/, "");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${originalName}"`,
    );
    res.setHeader("Content-Type", "application/octet-stream");
    res.send(decrypted);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Decryption failed — wrong key or corrupted file" });
  }
};
