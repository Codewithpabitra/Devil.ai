const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth.middleware");
const cryptoUpload = require("../middleware/cryptoUpload.middleware");
const {
  encryptFile,
  decryptFile,
} = require("../controllers/crypto.controller");

router.post("/encrypt", protect, cryptoUpload.single("file"), encryptFile);
router.post("/decrypt", protect, cryptoUpload.single("file"), decryptFile);

module.exports = router;
