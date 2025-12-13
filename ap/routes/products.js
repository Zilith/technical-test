const express = require('express');
const productController = require("../controllers/products.controller")
const router = express.Router();

// GET /products - Get all products
router.get('/', productController.getAllProducts);
// POST /products - Create product
router.post('/', productController.createProduct);
// PUT /products - update product
router.put('/:id', productController.updateProduct);
// DELETE /products - delete product
router.delete('/:id', productController.deleteProduct);


module.exports = router;