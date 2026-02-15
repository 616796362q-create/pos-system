const express = require('express');
const router = express.Router();
const {
    createSale,
    getAllSales,
    getSaleById,
    voidSale
} = require('../controllers/saleController');

router.post('/', createSale);
router.get('/', getAllSales);
router.get('/:id', getSaleById);
router.put('/:id/void', voidSale);

module.exports = router;
