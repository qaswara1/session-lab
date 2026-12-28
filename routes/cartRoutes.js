const express = require('express');
const cartViewModel = require('../viewModels/cartViewModel');
const { requireLogin, requireRole } = require('../middleware/auth');
const { sendSuccess } = require('../views/responseView');

const router = express.Router();

router.use(requireLogin); // every cart action requires login

// 3. Show the cart
router.get('/', async (req, res, next) => {
  try {
    sendSuccess(res, 'Shopping cart', await cartViewModel.getCart(req.session));
  } catch (err) {
    next(err);
  }
});

// 4. Add a product
router.post('/items', async (req, res, next) => {
  try {
    sendSuccess(res, 'Product added to the cart', await cartViewModel.addItem(req.session, req.body), 201);
  } catch (err) {
    next(err);
  }
});

// 5. Change the quantity of a product
router.put('/items/:productId', async (req, res, next) => {
  try {
    const cart = await cartViewModel.updateItem(req.session, req.params.productId, req.body);
    sendSuccess(res, 'Quantity updated', cart);
  } catch (err) {
    next(err);
  }
});

// 6. Remove a product
router.delete('/items/:productId', async (req, res, next) => {
  try {
    const cart = await cartViewModel.removeItem(req.session, req.params.productId);
    sendSuccess(res, 'Product removed from the cart', cart);
  } catch (err) {
    next(err);
  }
});

// 7. Total price
router.get('/total', async (req, res, next) => {
  try {
    sendSuccess(res, 'Cart total', await cartViewModel.getTotal(req.session));
  } catch (err) {
    next(err);
  }
});

// 8. Total price after the 10% discount (VIP only)
router.get('/discount', requireRole('vip'), async (req, res, next) => {
  try {
    sendSuccess(res, 'Cart total after discount', await cartViewModel.getDiscountedTotal(req.session));
  } catch (err) {
    next(err);
  }
});

// 9. Empty the cart (the user stays logged in)
router.delete('/', (req, res, next) => {
  try {
    sendSuccess(res, 'The cart is now empty', cartViewModel.clearCart(req.session));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
