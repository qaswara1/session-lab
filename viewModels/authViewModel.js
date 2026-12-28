const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');
const AppError = require('../utils/AppError');

// Checks the login details and returns the user data that is saved in the session
async function login(username, password) {
  if (typeof username !== 'string' || !username.trim() || typeof password !== 'string' || !password) {
    throw new AppError(400, 'username and password are required');
  }

  const user = await userModel.getUserByUsername(username.trim());
  const isMatch = user ? await bcrypt.compare(password, user.password) : false;
  if (!isMatch) {
    // Same message in both cases, so it does not reveal which usernames exist
    throw new AppError(401, 'Wrong username or password');
  }

  return { id: user.id, username: user.username, fullName: user.full_name, role: user.role };
}

module.exports = { login };
