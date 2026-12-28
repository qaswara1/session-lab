// The cart is kept only in the session, as { productId: quantity }.
// Names and prices are not saved here; they always come from the products table.

function getCart(session) {
  if (!session.cart) session.cart = {};
  return session.cart;
}

function getQuantity(session, productId) {
  return getCart(session)[productId] || 0;
}

function setQuantity(session, productId, quantity) {
  getCart(session)[productId] = quantity;
}

function removeItem(session, productId) {
  delete getCart(session)[productId];
}

function clear(session) {
  session.cart = {};
}

module.exports = { getCart, getQuantity, setQuantity, removeItem, clear };
