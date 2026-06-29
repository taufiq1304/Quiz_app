require("dotenv").config();
const db = require("../config/db");

async function checkUsers() {
  try {
    const [users] = await db.query("SELECT id, name, email, is_verified FROM users");
    console.log("Users in DB:");
    console.table(users);
  } catch (error) {
    console.error("Failed to query users:", error);
  } finally {
    process.exit();
  }
}

checkUsers();
