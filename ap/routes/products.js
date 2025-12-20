const express = require('express');
const router = express.Router();
const Product = require('../models/product');
let products = [];

// GET /products - Get all products
router.get('/', (req, res) => {
    res.status(200).json(products);
});

// POST /products - Create product
router.post('/', (req, res) => {
    try {
        const { name, descr, price } = req.body;
        if (!name || !descr || !price || typeof price !== 'number' || price <= 0) {
            return res.status(400).json({ error: 'Invalid data: name, descr, and price (positive number) are required.' });
        }
        const newProduct = new Product(products.length + 1, name, descr, price, new Date());
        products.push(newProduct);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: 'Internal server error jj' });
    }
});


/**
 * Were missing some routes here...
 */

module.exports = router;