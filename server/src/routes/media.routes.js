const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload.middleware");
const protect = require("../middleware/auth.middleware");
const { uploadMedia } = require("../controllers/media.controller");

router.post("/upload", protect, upload.single("file"), uploadMedia);

module.exports = router;