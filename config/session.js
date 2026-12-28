const session = require('express-session');

const COOKIE_NAME = 'shopping.sid';

const sessionMiddleware = session({
  name: COOKIE_NAME,
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false, // no session until the user logs in
  rolling: true, // every request restarts the 5 minutes
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    maxAge: Number(process.env.SESSION_MAX_AGE_MS) || 5 * 60 * 1000,
  },
});

module.exports = { sessionMiddleware, COOKIE_NAME };
