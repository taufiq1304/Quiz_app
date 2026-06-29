require("dotenv").config();
const db = require("../config/db");

async function getOtp() {
  try {
    const [users] = await db.query("SELECT id, name, email, is_verified FROM users WHERE email = 'verify@gmail.com'");
    if (users.length === 0) {
      console.log("User 'verify@gmail.com' not registered yet.");
      return;
    }
    console.log("User found:", users[0]);

    const [otps] = await db.query("SELECT * FROM users_verification WHERE user_id = ? ORDER BY id DESC LIMIT 1", [users[0].id]);
    console.log("Latest OTP details:", otps[0]);
  } catch (error) {
    console.error(error);
  } finally {
    process.exit();
  }
}

getOtp();
