const productModel = require('../models/productModel');

async function getProducts() {
  const products = await productModel.getAllProducts();
  // MySQL returns DECIMAL as a string
  return products.map((product) => ({ ...product, price: Number(product.price) }));
}

module.exports = { getProducts };
