const express = require('express');
const productViewModel = require('../viewModels/productViewModel');
const { sendSuccess } = require('../views/responseView');

const router = express.Router();

// 2. All products
router.get('/', async (req, res, next) => {
  try {
    sendSuccess(res, 'Products list', { products: await productViewModel.getProducts() });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
