const express = require('express');
const router = express.Router();
const Product = require('../models/product');
let products = [];

// GET /products - Get all products
router.get('/', (req, res) => {
    try {
        res.status(200).json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Error al obtener los productos',
            details: error.message
        });
    }
});

// GET /products/:id - Get product by ID
router.get('/:id', (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({
                success: false,
                error: 'El ID debe ser un número válido'
            });
        }

        const product = products.find(p => p.id === parseInt(id));

        if (!product) {
            return res.status(404).json({
                success: false,
                error: 'Producto no encontrado'
            });
        }

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Error al obtener el producto',
            details: error.message
        });
    }
});


// POST /products - Create product
router.post('/', (req, res) => {
    const { name, descr, price } = req.body;
    const newProduct = {
        id: products.length + 1,
        name,
        descr,
        price,
        creationDate: new Date()
    };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// 

module.exports = router;