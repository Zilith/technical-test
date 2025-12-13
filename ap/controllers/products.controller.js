const productService = require("../services/products.service")

exports.getAllProducts = (req, res) => {
    try {
        res.status(200).json(productService.getAll());
    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        })
    }
}

exports.createProduct = (req, res) => {
    try {
        res.status(201).json(productService.createProduct(req.body));
    } catch (error) {
        res.status(400).json({
            message: "Bad request"
        })
    }
}

exports.updateProduct = (req, res) => {
    try {
        res.status(200).json(productService.updateProduct(req.params.id, req.body));
    } catch (error) {
        res.status(404).json({
            message: "Product not found"
        })
    }
}

exports.deleteProduct = (req, res) => {
    try {
        res.status(204).json(productService.deleteProduct(req.params.id));
    } catch (error) {
        res.status(404).json({
            message: "Product not found"
        })
    }
}

exports.getProductById = (req, res) => {
    try {
        res.status(200).json(productService.getProductById(req.params.id));
    } catch (error) {
        res.status(404).json({
            message: "Product not found"
        })
    }
}

