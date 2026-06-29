const express = require("express");
const router = express.Router();
const { getQuestions } = require("../../controllers/1.0/questionController");

router.get("/", getQuestions);

module.exports = router;
