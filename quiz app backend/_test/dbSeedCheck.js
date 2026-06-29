require("dotenv").config();
const db = require("../config/db");

async function checkContent() {
  try {
    const [questions] = await db.query("SELECT * FROM quiz_questions");
    console.log("Questions count:", questions.length);
    console.table(questions);

    const [options] = await db.query("SELECT * FROM quiz_question_options");
    console.log("Options count:", options.length);
    console.table(options.slice(0, 10));

    const [answers] = await db.query("SELECT * FROM quiz_question_answers");
    console.log("Answers count:", answers.length);
    console.table(answers);

    const [results] = await db.query("SELECT * FROM results");
    console.log("Results count:", results.length);
    console.table(results);

    const [userAnswers] = await db.query("SELECT * FROM user_answers");
    console.log("User answers count:", userAnswers.length);
    console.table(userAnswers);
  } catch (error) {
    console.error("Content check failed:", error);
  } finally {
    process.exit();
  }
}

checkContent();
