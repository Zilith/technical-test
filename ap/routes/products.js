const express = require('express');
const router = express.Router();
const Product = require('../models/product');
let products = [];

// GET /products - Get all products
router.get('/', (req, res) => {
    try {
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// GET /products/:id - Get product by ID
router.get('/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }
        const product = products.find(p => p.id === id);
        if (!product) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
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

// POST /products - Create product
router.post('/', (req, res) => {
    try {
        const { name, descr, price } = req.body;
        if (!name || !descr || !price || typeof price !== 'number' || price <= 0) {
            return res.status(400).json({ error: 'Datos inválidos: name, descr y price (número positivo) son requeridos' });
        }
        const newProduct = new Product(products.length + 1, name, descr, price, new Date());
        products.push(newProduct);
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});

// PUT /products/:id - Update product
router.put('/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ error: 'ID inválido' });
        }
        const { name, descr, price } = req.body;
        if ((name && typeof name !== 'string') || (descr && typeof descr !== 'string') || (price && (typeof price !== 'number' || price <= 0))) {
            return res.status(400).json({ error: 'Datos inválidos' });
        }
        const productIndex = products.findIndex(p => p.id === id);
        if (productIndex === -1) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        if (name !== undefined) products[productIndex].name = name;
        if (descr !== undefined) products[productIndex].descr = descr;
        if (price !== undefined) products[productIndex].price = price;
        res.status(200).json(products[productIndex]);
    } catch (error) {
        res.status(500).json({ error: 'Error interno del servidor' });
    }
});
/**
 * Were missing some routes here...
 */

module.exports = router;