const express = require('express');
const router = express.Router();
const productRoutes = require('./productRoutes');

// Home route - redirect to products
router.get('/', (req, res) => {
  res.redirect('/products');
});

// Mount product routes
router.use('/', productRoutes);

module.exports = router;
