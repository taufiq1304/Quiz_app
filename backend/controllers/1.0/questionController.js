const db = require("../../config/db");

const getQuestions = async (req, res) => {
  try {
    const query = `
      SELECT
        q.id AS question_id,
        q.question,
        o.id AS option_id,
        o.option_text
      FROM quiz_questions q
      LEFT JOIN quiz_question_options o
        ON q.id = o.quiz_questions_id
      LEFT JOIN quiz_question_answers a
        ON q.id = a.quiz_questions_id
      ORDER BY q.id, o.id;
    `;

    const [rows] = await db.query(query);

    const questionsMap = {};

    rows.forEach((row) => {
      if (!questionsMap[row.question_id]) {
        questionsMap[row.question_id] = {
          question_id: row.question_id,
          question: row.question,
          correct_option_id: row.correct_option_id,
          options: [],
        };
      }

      if (row.option_id) {
        questionsMap[row.question_id].options.push({
          option_id: row.option_id,
          option_text: row.option_text,
        });
      }
    });

    const questions = Object.values(questionsMap);

    return res.status(200).json({
      success: true,
      count: questions.length,
      questions,
    });
  } catch (error) {
    console.error("Get Questions Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getQuestions,
};