const express = require('express');
const router = express.Router();
const validateApiKey = require('../middleware/validateApiKey');
const validateToken = require('../middleware/validateToken');
const { getPublicProducts, createProduct, updateProduct, deleteProduct } =
 require('../controllers/productController');

// public
router.get('/public', validateApiKey, getPublicProducts);

// private
router.post('/private', validateToken, createProduct);
router.put('/private/:id', validateToken, updateProduct);
router.delete('/private/:id', validateToken, deleteProduct);

module.exports = router;
