const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth.middleware");
const { listVault, unlockFile, deleteFile } = require("../controllers/vault.controller");

router.get("/", protect, listVault);
router.post("/:id/unlock", protect, unlockFile);
router.delete("/:id", protect, deleteFile);

module.exports = router;