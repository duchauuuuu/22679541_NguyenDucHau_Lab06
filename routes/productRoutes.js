const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const upload = require('../middlewares/upload');
const { productValidationRules, validate } = require('../middlewares/validation');

// Product routes
router.get('/products', productController.index);
router.get('/products/create', productController.create);
router.post('/products',
  upload.single('image'),
  productValidationRules(),
  validate,
  productController.store
);
router.get('/products/search', productController.search);
router.get('/products/:id', productController.show);
router.get('/products/:id/edit', productController.edit);
router.post('/products/:id/update',
  upload.single('image'),
  productValidationRules(),
  validate,
  productController.update
);
router.post('/products/:id/delete', productController.destroy);

module.exports = router;
