const AppError = require('./AppError');

// Quantity from the request body: must be a whole number, 1 or more
function parseQuantity(value) {
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new AppError(400, 'quantity must be a positive whole number');
  }
  return value;
}

// Product id: a number in the body, or a string of digits in the URL
function parseProductId(value) {
  const id = typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value;
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new AppError(400, 'productId must be a positive whole number');
  }
  return id;
}

module.exports = { parseQuantity, parseProductId };
