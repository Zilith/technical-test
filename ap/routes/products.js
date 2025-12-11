const express = require('express');
const router = express.Router();
const Product = require('../models/product');
let products = [];

// GET /products - Get all products
router.get('/', (req, res) => {
    res.status(200).json(products);
});

//Error handling: Validation of required fields
router.post('/', (req, res) => {
    const { name, descr, price } = req.body;

  
    if (!name || !descr || !price) {
        return res.status(400).json({ 
            message: 'Faltan datos requeridos: name, descr y price son obligatorios.' 
        });
    }

   // Improved ID generation to avoid simple duplicates
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

    const newProduct = new Product(newId, name, descr, price, new Date());
    
    products.push(newProduct);
    res.status(201).json(newProduct);
});

module.exports = router;