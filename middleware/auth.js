const { sendError } = require('../views/responseView');

// Authentication: is there a logged-in user in the session?
function requireLogin(req, res, next) {
  if (!req.session.user) {
    return sendError(res, 401, 'Please log in first (not logged in, or the session has expired)');
  }
  next();
}

// Authorization: does the logged-in user have the required role? Use after requireLogin
function requireRole(role) {
  return (req, res, next) => {
    if (req.session.user.role !== role) {
      return sendError(res, 403, `Access denied: only ${role} users are allowed`);
    }
    next();
  };
}

module.exports = { requireLogin, requireRole };
