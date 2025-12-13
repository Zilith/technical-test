const express = require('express');
const productController = require("../controllers/products.controller")
const router = express.Router();

// GET /products - Get all products
router.get('/', productController.getAllProducts);
// GET /products - Get product by id
router.get('/:id', productController.getProductById);
// POST /products - Create product
router.post('/', productController.createProduct);
// PUT /products - update product
router.put('/:id', productController.updateProduct);
// DELETE /products - delete product
router.delete('/:id', productController.deleteProduct);


module.exports = router;