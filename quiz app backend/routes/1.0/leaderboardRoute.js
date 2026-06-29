const express = require("express");
const router = express.Router();
const { getLeaderboard } = require("../../controllers/1.0/leaderboard");

router.get("/", getLeaderboard);

module.exports = router;