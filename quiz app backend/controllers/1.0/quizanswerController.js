const db = require("../../config/db"); // Adjust this path to your database configuration

// Handle quiz submission and calculate marks
const submitTest = async (req, res) => {
  const { user_id, answers } = req.body;

  // Basic validation
  if (!user_id || !Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ 
      success: false, 
      message: "Invalid submission data." 
    });
  }

  try {
    // 1. Delete previous answers for this user
    await db.execute(
      "DELETE FROM user_answers WHERE user_id = ?",
      [user_id]
    );

    let totalMarks = 0;

    // 2. Loop through each submitted response and check correctness, then store in user_answers
    for (const ans of answers) {
      const { question_id, option_id } = ans;

      // Check if this option matches the correct answer in quiz_question_answers
      const [rows] = await db.execute(
        `SELECT * FROM quiz_question_answers 
         WHERE quiz_questions_id = ? AND quiz_question_options_id = ?`,
        [question_id, option_id]
      );

      const isCorrect = rows.length > 0 ? 1 : 0;

      // If a match is found, increment the user's score
      if (isCorrect) {
        totalMarks += 1;
      }

      // Store individual answer in user_answers table
      await db.execute(
        `INSERT INTO user_answers (user_id, question_id, option_id, is_correct)
         VALUES (?, ?, ?, ?)`,
        [user_id, question_id, option_id, isCorrect]
      );
    }

    // 3. Insert or update the score in results table (keeping the highest score)
    const [existingResult] = await db.execute(
      `SELECT id, marks FROM results WHERE user_id = ?`,
      [user_id]
    );

    if (existingResult.length > 0) {
      const currentHighest = Number(existingResult[0].marks);
      const newMarks = Math.max(currentHighest, totalMarks);
      await db.execute(
        `UPDATE results SET marks = ? WHERE user_id = ?`,
        [newMarks, user_id]
      );
    } else {
      await db.execute(
        `INSERT INTO results (user_id, marks) VALUES (?, ?)`,
        [user_id, totalMarks]
      );
    }

    // Return the response format React frontend expects
    return res.status(200).json({
      success: true,
      marks: totalMarks,
      message: "Quiz submitted successfully!",
    });

  } catch (error) {
    console.error("Database Error during quiz submission:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Internal server error." 
    });
  }
};

module.exports = {
  submitTest,
};