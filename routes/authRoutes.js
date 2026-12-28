const express = require('express');
const { promisify } = require('util');
const authViewModel = require('../viewModels/authViewModel');
const { requireLogin } = require('../middleware/auth');
const { sendSuccess } = require('../views/responseView');
const { COOKIE_NAME } = require('../config/session');

const router = express.Router();

// 1. Login
router.post('/login', async (req, res, next) => {
  try {
    const user = await authViewModel.login(req.body.username, req.body.password);

    // Start a new session, so nothing is left from a previous user
    await promisify(req.session.regenerate).call(req.session);
    req.session.user = user;
    req.session.cart = {};

    sendSuccess(res, 'Login successful', { user });
  } catch (err) {
    next(err);
  }
});

// 10. Logout
router.post('/logout', requireLogin, async (req, res, next) => {
  try {
    await promisify(req.session.destroy).call(req.session);
    res.clearCookie(COOKIE_NAME);
    sendSuccess(res, 'Logout successful');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
