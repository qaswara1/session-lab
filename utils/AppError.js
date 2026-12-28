// An expected error, with the HTTP status that should be returned to the client
class AppError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

module.exports = AppError;
