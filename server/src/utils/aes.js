const crypto = require("crypto");

const ALGORITHM = "aes-256-cbc";

// Derive a consistent 32-byte key from any user-provided secret string
const deriveKey = (secret) => {
  return crypto.createHash("sha256").update(secret).digest();
};

const encryptBuffer = (buffer, secret) => {
  const key = deriveKey(secret);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);
  // Prepend the IV so decryption can read it back out later
  return Buffer.concat([iv, encrypted]);
};

const decryptBuffer = (buffer, secret) => {
  const key = deriveKey(secret);
  const iv = buffer.subarray(0, 16);
  const encrypted = buffer.subarray(16);
  const decipher = crypto.createDecipheriv(ALGORITHM, key, iv);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]);
};

module.exports = { encryptBuffer, decryptBuffer };
