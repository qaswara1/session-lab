const pool = require('../config/db');

async function getUserByUsername(username) {
  const [rows] = await pool.execute(
    'SELECT id, username, password, full_name, role FROM users WHERE username = ?',
    [username]
  );
  return rows[0]; // undefined if not found
}

module.exports = { getUserByUsername };
