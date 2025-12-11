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

// GET /products/:id - Get produtcs by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    const product = products.find(p => p.id === parseInt(id));

    
    if (!product) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }

    res.status(200).json(product);
});

// PUT /products/:id - update a product 
router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { name, descr, price } = req.body;

    const index = products.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
        return res.status(404).json({ message: 'Producto no encontrado para actualizar' });
    }


    products[index].name = name || products[index].name;
    products[index].descr = descr || products[index].descr;
    products[index].price = price || products[index].price;

    res.status(200).json(products[index]);
});

// DELETE /products/:id - Delete a Product
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const index = products.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
        return res.status(404).json({ message: 'Producto no encontrado' });
    }

    
    products.splice(index, 1);
    
    res.status(200).json({ message: 'Producto eliminado exitosamente' });
});

module.exports = router;