const express = require('express');
const {
    getProductById,
    getProducts,
} = require('../controllers/productsController');

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);

module.exports = router;
