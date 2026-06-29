require("dotenv").config();
const db = require("../config/db");

async function checkIndexes() {
  try {
    const [resultsIdx] = await db.query("SHOW INDEX FROM results");
    console.log("Indexes on results:");
    console.table(resultsIdx);

    const [userAnswersIdx] = await db.query("SHOW INDEX FROM user_answers");
    console.log("Indexes on user_answers:");
    console.table(userAnswersIdx);
  } catch (error) {
    console.error("Index check failed:", error);
  } finally {
    process.exit();
  }
}

checkIndexes();
