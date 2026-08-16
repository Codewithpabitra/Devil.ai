const express = require("express");
const router = express.Router();
const protect = require("../middleware/auth.middleware");
const {
  getAnalyses,
  getAnalysisById,
} = require("../controllers/analysis.controller");

router.get("/", protect, getAnalyses);
router.get("/:id", protect, getAnalysisById);

module.exports = router;