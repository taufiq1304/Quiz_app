const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const authRoutes = require("./routes/1.0/authRoutes");
const questionRoutes=require("./routes/1.0/questionsroutes")
const answerRoutes=require("./routes/1.0/quizAnswer")
const leaderboardRoutes = require("./routes/1.0/leaderboardRoute");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Quiz API is running",
  });
});

// Authentication APIs
app.use("/api/1.0", authRoutes);
app.use("/api/1.0/questions", questionRoutes)
app.use("/api/1.0", answerRoutes); // Handles POST /api/1.0/submit

app.use("/api/1.0/leaderboard", leaderboardRoutes);


async function startServer() {
  try {
    await db.query("SELECT 1");

    console.log("Connected to MySQL database");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error(
      "Could not connect to MySQL database:",
      error.message
    );

    process.exit(1);
  }
}

startServer();