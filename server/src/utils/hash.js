const crypto = require("crypto");
const fs = require("fs");

const hashBuffer = (buffer) =>
  crypto.createHash("sha256").update(buffer).digest("hex");

const generateFileHash = (filePath) => hashBuffer(fs.readFileSync(filePath));

module.exports = { generateFileHash, hashBuffer };