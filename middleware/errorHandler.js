const { sendError } = require('../views/responseView');

function notFound(req, res) {
  sendError(res, 404, 'Route not found');
}

// Express recognizes an error handler by its 4 parameters
function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return sendError(res, 400, 'The request body is not valid JSON');
  }
  if (err.status && err.status < 500) {
    return sendError(res, err.status, err.message);
  }
  console.error(err);
  sendError(res, 500, 'Internal server error');
}

module.exports = { notFound, errorHandler };
