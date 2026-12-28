// There is no FE, so the "view" is the JSON. All responses have the same structure.

function sendSuccess(res, message, data = null, status = 200) {
  res.status(status).json({ success: true, message, data });
}

function sendError(res, status, message) {
  res.status(status).json({ success: false, message, data: null });
}

module.exports = { sendSuccess, sendError };
