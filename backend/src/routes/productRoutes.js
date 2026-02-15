const express = require('express');
const router = express.Router();
const { getProducts, createProduct, searchProducts, deleteProduct, updateProduct } = require('../controllers/productController');

router.get('/', getProducts);
router.post('/', createProduct);
router.get('/search', searchProducts);
router.delete('/:id', deleteProduct);
router.put('/:id', updateProduct);

module.exports = router;
