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
            message: "Prduct not found"
        })
    }
}

