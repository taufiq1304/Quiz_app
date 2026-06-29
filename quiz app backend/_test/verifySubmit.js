require("dotenv").config();
const db = require("../config/db");

async function runVerification() {
  try {
    console.log("Starting backend API verification...");

    const testUserId = 1; // 'ahmad'

    // Delete any existing user answers and results for test user to start clean
    await db.execute("DELETE FROM user_answers WHERE user_id = ?", [testUserId]);
    await db.execute("DELETE FROM results WHERE user_id = ?", [testUserId]);

    // Mock answers:
    // Q1: correct option is 1
    // Q2: correct option is 5
    // Q3: correct option is 9 (let's send 10 - wrong option)
    // Q4: correct option is 13
    const answers = [
      { question_id: 1, option_id: 1 }, // Correct (1 mark)
      { question_id: 2, option_id: 5 }, // Correct (1 mark)
      { question_id: 3, option_id: 10 }, // Wrong (0 marks)
      { question_id: 4, option_id: 13 }, // Correct (1 mark)
    ];

    // Mock call to submit controller logic directly using simulated req and res
    const { submitTest } = require("../controllers/1.0/quizanswerController");
    const { getLeaderboard } = require("../controllers/1.0/leaderboard");

    let responseJson = null;
    let responseStatus = null;

    const mockRes = {
      status: function (code) {
        responseStatus = code;
        return this;
      },
      json: function (data) {
        responseJson = data;
        return this;
      }
    };

    const mockReqSubmit1 = {
      body: {
        user_id: testUserId,
        answers: answers
      }
    };

    console.log("\n--- Submitting First Attempt (Expected: 3 Marks) ---");
    await submitTest(mockReqSubmit1, mockRes);
    console.log("Response Status:", responseStatus);
    console.log("Response JSON:", responseJson);

    // Verify user_answers table has the correct data
    const [userAnsRows] = await db.query("SELECT * FROM user_answers WHERE user_id = ?", [testUserId]);
    console.log("User Answers saved in DB:");
    console.table(userAnsRows);

    // Verify results table has 3 marks
    const [resultRows] = await db.query("SELECT * FROM results WHERE user_id = ?", [testUserId]);
    console.log("Result saved in DB:");
    console.table(resultRows);

    if (resultRows.length !== 1 || Number(resultRows[0].marks) !== 3) {
      throw new Error(`Verification failed: Expected 1 result row with 3 marks, got: ${JSON.stringify(resultRows)}`);
    }

    // Now submit a second attempt with a HIGHER score (Expected: 4 Marks)
    const answersAttempt2 = [
      { question_id: 1, option_id: 1 }, // Correct (1 mark)
      { question_id: 2, option_id: 5 }, // Correct (1 mark)
      { question_id: 3, option_id: 9 },  // Correct (1 mark)
      { question_id: 4, option_id: 13 }, // Correct (1 mark)
    ];

    const mockReqSubmit2 = {
      body: {
        user_id: testUserId,
        answers: answersAttempt2
      }
    };

    console.log("\n--- Submitting Second Attempt with Higher Score (Expected: 4 Marks) ---");
    await submitTest(mockReqSubmit2, mockRes);
    console.log("Response Status:", responseStatus);
    console.log("Response JSON:", responseJson);

    const [resultRows2] = await db.query("SELECT * FROM results WHERE user_id = ?", [testUserId]);
    console.log("Result in DB after higher score attempt:");
    console.table(resultRows2);

    if (resultRows2.length !== 1 || Number(resultRows2[0].marks) !== 4) {
      throw new Error(`Verification failed: Expected 1 result row with 4 marks, got: ${JSON.stringify(resultRows2)}`);
    }

    // Now submit a third attempt with a LOWER score (Expected: 2 Marks but result should KEEP 4 marks as highest)
    const answersAttempt3 = [
      { question_id: 1, option_id: 1 }, // Correct (1 mark)
      { question_id: 2, option_id: 6 }, // Wrong (0 marks)
      { question_id: 3, option_id: 10 }, // Wrong (0 marks)
      { question_id: 4, option_id: 13 }, // Correct (1 mark)
    ];

    const mockReqSubmit3 = {
      body: {
        user_id: testUserId,
        answers: answersAttempt3
      }
    };

    console.log("\n--- Submitting Third Attempt with Lower Score (Expected: 2 Marks, DB should keep 4 Marks) ---");
    await submitTest(mockReqSubmit3, mockRes);
    console.log("Response Status:", responseStatus);
    console.log("Response JSON (this attempt score):", responseJson);

    const [resultRows3] = await db.query("SELECT * FROM results WHERE user_id = ?", [testUserId]);
    console.log("Result in DB after lower score attempt (should still be 4):");
    console.table(resultRows3);

    if (resultRows3.length !== 1 || Number(resultRows3[0].marks) !== 4) {
      throw new Error(`Verification failed: Expected result to remain 4, got: ${JSON.stringify(resultRows3)}`);
    }

    // Check Leaderboard deduplication
    console.log("\n--- Checking Leaderboard Output ---");
    let leaderboardJson = null;
    const mockResLeaderboard = {
      status: function (code) { return this; },
      json: function (data) {
        leaderboardJson = data;
        return this;
      }
    };

    await getLeaderboard({}, mockResLeaderboard);
    console.log("Leaderboard user rows matching our test user:");
    const matchedUsers = leaderboardJson.leaderboard.filter(u => u.id === testUserId);
    console.table(matchedUsers);

    if (matchedUsers.length !== 1) {
      throw new Error(`Verification failed: Expected test user to appear exactly once, appeared: ${matchedUsers.length} times`);
    }
    if (Number(matchedUsers[0].marks) !== 4) {
      throw new Error(`Verification failed: Expected test user score on leaderboard to be 4, got: ${matchedUsers[0].marks}`);
    }

    console.log("\n🎉 Verification SUCCESSFUL! All backend tests passed.");

  } catch (error) {
    console.error("\n❌ Verification FAILED:", error);
  } finally {
    process.exit();
  }
}

runVerification();
