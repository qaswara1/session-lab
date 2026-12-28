const productModel = require('../models/productModel');
const cartModel = require('../models/cartModel');
const AppError = require('../utils/AppError');
const { parseQuantity, parseProductId } = require('../utils/validation');

const VIP_DISCOUNT_PERCENT = 10;

// Sums are calculated in agorot (whole numbers) to avoid errors like 0.1 + 0.2
const toAgorot = (price) => Math.round(Number(price) * 100);
const toShekels = (agorot) => agorot / 100;

async function findProduct(productId) {
  const product = await productModel.getProductById(productId);
  if (!product) throw new AppError(404, 'Product not found');
  return product;
}

function checkInCart(session, productId) {
  if (cartModel.getQuantity(session, productId) === 0) {
    throw new AppError(404, 'Product is not in the cart');
  }
}

// Joins the cart in the session with the current names and prices in the DB
async function loadCart(session) {
  const ids = Object.keys(cartModel.getCart(session)).map(Number);
  const products = await productModel.getProductsByIds(ids);

  let totalAgorot = 0;
  const items = products.map((product) => {
    const quantity = cartModel.getQuantity(session, product.id);
    const unitAgorot = toAgorot(product.price);
    totalAgorot += unitAgorot * quantity;
    return {
      productId: product.id,
      name: product.name,
      unitPrice: toShekels(unitAgorot),
      quantity,
      totalPrice: toShekels(unitAgorot * quantity),
    };
  });
  return { items, totalAgorot };
}

async function getCart(session) {
  const { items } = await loadCart(session);
  return { items };
}

async function addItem(session, body) {
  const productId = parseProductId(body.productId);
  const quantity = parseQuantity(body.quantity);
  const product = await findProduct(productId);

  const inCart = cartModel.getQuantity(session, productId);
  if (inCart + quantity > product.stock) {
    throw new AppError(409, `Not enough stock: ${product.stock} available, ${inCart} already in the cart`);
  }
  cartModel.setQuantity(session, productId, inCart + quantity);
  return getCart(session);
}

async function updateItem(session, productIdParam, body) {
  const productId = parseProductId(productIdParam);
  const quantity = parseQuantity(body.quantity);
  checkInCart(session, productId);

  const product = await findProduct(productId);
  if (quantity > product.stock) {
    throw new AppError(409, `Not enough stock: ${product.stock} available`);
  }
  cartModel.setQuantity(session, productId, quantity);
  return getCart(session);
}

async function removeItem(session, productIdParam) {
  const productId = parseProductId(productIdParam);
  checkInCart(session, productId);
  cartModel.removeItem(session, productId);
  return getCart(session);
}

function clearCart(session) {
  cartModel.clear(session);
  return { items: [] };
}

async function getTotal(session) {
  const { totalAgorot } = await loadCart(session);
  return { total: toShekels(totalAgorot) };
}

async function getDiscountedTotal(session) {
  const { totalAgorot } = await loadCart(session);
  const discountAgorot = Math.round((totalAgorot * VIP_DISCOUNT_PERCENT) / 100);
  return {
    total: toShekels(totalAgorot),
    discountPercent: VIP_DISCOUNT_PERCENT,
    discount: toShekels(discountAgorot),
    totalAfterDiscount: toShekels(totalAgorot - discountAgorot),
  };
}

module.exports = { getCart, addItem, updateItem, removeItem, clearCart, getTotal, getDiscountedTotal };
