const express = require("express");
const router = express.Router();
const quizAnswerController = require("../../controllers/1.0/quizanswerController");

// POST /api/1.0/submit
router.post("/submit", quizAnswerController.submitTest);

module.exports = router;