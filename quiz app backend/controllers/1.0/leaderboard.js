const db = require("../../config/db");

const getLeaderboard = async (req, res) => {
  try {
    const [leaderboard] = await db.query(`
      SELECT
          u.id,
          u.name,
          MAX(r.marks) AS marks,
          DENSE_RANK() OVER (ORDER BY MAX(r.marks) DESC) AS rank_position
      FROM results r
      INNER JOIN users u
          ON u.id = r.user_id
      GROUP BY u.id, u.name
      ORDER BY marks DESC
    `);

    const topThree = leaderboard.slice(0, 3);

    return res.status(200).json({
      success: true,
      topThree,
      leaderboard
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};

module.exports = {
  getLeaderboard
};