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
    try {
        const { name, descr, price, stock } = req.body;

        if (!name || !descr || price === undefined || stock === undefined) {
            return res.status(400).json({
                success: false,
                error: 'Faltan campos requeridos',
                required: ['name', 'descr', 'price', 'stock']
            });
        }

        if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
            return res.status(400).json({ 
                success: false,
                error: 'El nombre debe ser una cadena de texto no vacía' 
            });
        }
        
        if (descr !== undefined && (typeof descr !== 'string' || descr.trim() === '')) {
            return res.status(400).json({ 
                success: false,
                error: 'La descripción debe ser una cadena de texto no vacía' 
            });
        }
        
        if (price !== undefined && (typeof price !== 'number' || price < 0)) {
            return res.status(400).json({ 
                success: false,
                error: 'El precio debe ser un número positivo' 
            });
        }

        if (stock !== undefined && (typeof stock !== 'number' || stock < 0)) {
            return res.status(400).json({ 
                success: false,
                error: 'El stock debe ser un número positivo' 
            });
        }

        const newProduct = new Product(
            products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
            name.trim(),
            descr.trim(),
            price,
            stock,
            new Date()
        );
        
        products.push(newProduct);

        res.status(201).json({
            success: true,
            message: 'Producto creado exitosamente',
            data: newProduct
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: 'Error al crear el producto',
            details: error.message
        });
    }
});

// PUT /products/:id - Update product
router.put('/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { name, descr, price, stock } = req.body;

        if (isNaN(id)) {
            return res.status(400).json({ 
                success: false,
                error: 'El ID debe ser un número válido' 
            });
        }

        const productIndex = products.findIndex(p => p.id === parseInt(id));
        
        if (productIndex === -1) {
            return res.status(404).json({ 
                success: false,
                error: 'Producto no encontrado' 
            });
        }
        
        if (name === undefined && descr === undefined && price === undefined) {
            return res.status(400).json({ 
                success: false,
                error: 'Debe proporcionar al menos un campo para actualizar',
                fields: ['name', 'descr', 'price', 'stock']
            });
        }
        
        if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
            return res.status(400).json({ 
                success: false,
                error: 'El nombre debe ser una cadena de texto no vacía' 
            });
        }
        
        if (descr !== undefined && (typeof descr !== 'string' || descr.trim() === '')) {
            return res.status(400).json({ 
                success: false,
                error: 'La descripción debe ser una cadena de texto no vacía' 
            });
        }
        
        if (price !== undefined && (typeof price !== 'number' || price < 0)) {
            return res.status(400).json({ 
                success: false,
                error: 'El precio debe ser un número positivo' 
            });
        }

        if (stock !== undefined && (typeof stock !== 'number' || stock < 0)) {
            return res.status(400).json({ 
                success: false,
                error: 'El stock debe ser un número positivo' 
            });
        }
        
        if (name !== undefined) products[productIndex].name = name.trim();
        if (descr !== undefined) products[productIndex].descr = descr.trim();
        if (price !== undefined) products[productIndex].price = price;
        if (stock !== undefined) products[productIndex].stock = stock;
        
        res.status(200).json({
            success: true,
            message: 'Producto actualizado exitosamente',
            data: products[productIndex]
        });

    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: 'Error al actualizar el producto', 
            details: error.message 
        });
    }
});

// DELETE /products/:id - Delete product
router.delete('/:id', (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ 
                success: false,
                error: 'El ID debe ser un número válido' 
            });
        }

        const productIndex = products.findIndex(p => p.id === parseInt(id));

        if (productIndex === -1) {
            return res.status(404).json({ 
                success: false,
                error: 'Producto no encontrado' 
            });
        }

        const deletedProduct = products.splice(productIndex, 1)[0];

        res.status(200).json({ 
            success: true,
            message: 'Producto eliminado exitosamente', 
            data: deletedProduct 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false,
            error: 'Error al eliminar el producto', 
            details: error.message 
        });
    }
});


module.exports = router;