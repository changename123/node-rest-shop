const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const Product = require('../models/product');

const router = express.Router();

const storage = multer.diskStorage({
    destination: 'uploads/',
    filename: (req, file, callback) => {
        const safeOriginalName = path
            .basename(file.originalname)
            .replace(/[^a-zA-Z0-9._-]/g, '_');
        const timestamp = new Date().toISOString().replace(/:/g, '-');

        callback(null, `${timestamp}-${safeOriginalName}`);
    }
});

const fileFilter = (req, file, callback) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
        return callback(null, true);
    }

    callback(null, false);
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// GET /products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find()
            .select('name price _id productImage');

        const response = {
            count: products.length,
            products: products.map((product) => ({
                name: product.name,
                price: product.price,
                _id: product._id,
                productImage: product.productImage,
                request: {
                    type: 'GET',
                    url: `http://localhost:3000/products/${product._id}`
                }
            }))
        };

        res.status(200).json(response);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// POST /products
router.post('/', upload.single('productImage'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: 'A JPEG or PNG product image is required'
        });
    }

    const product = new Product({
        _id: new mongoose.Types.ObjectId(),
        name: req.body.name,
        price: req.body.price,
        productImage: req.file.path
    });

    try {
        const result = await product.save();

        res.status(201).json({
            message: 'Created product successfully',
            createdProduct: {
                name: result.name,
                price: result.price,
                _id: result._id,
                productImage: result.productImage
            },
            request: {
                type: 'GET',
                url: `http://localhost:3000/products/${result._id}`
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// GET /products/:productID
router.get('/:productID', async (req, res) => {
    try {
        const product = await Product.findById(req.params.productID)
            .select('name price _id productImage');

        if (!product) {
            return res.status(404).json({
                message: 'No valid entry found for provided ID'
            });
        }

        res.status(200).json({
            product: product,
            request: {
                type: 'GET',
                description: 'Get all products',
                url: 'http://localhost:3000/products'
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// PATCH /products/:productID
router.patch('/:productID', (req, res) => {
    const id = req.params.productID;
    const updateOps = {};

    for (const operation of req.body) {
        updateOps[operation.propName] = operation.value;
    }

    Product.updateOne(
        { _id: id },
        { $set: updateOps },
        { runValidators: true }
    )
        .exec()
        .then((result) => {
            if (result.matchedCount === 0) {
                return res.status(404).json({
                    message: 'No valid entry found for provided ID'
                });
            }

            res.status(200).json({
                message: 'Product updated',
                request: {
                    type: 'GET',
                    url: `http://localhost:3000/products/${id}`
                }
            });
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: error.message });
        });
});

// DELETE /products/:productID
router.delete('/:productID', (req, res) => {
    const id = req.params.productID;

    Product.deleteOne({ _id: id })
        .exec()
        .then((result) => {
            if (result.deletedCount === 0) {
                return res.status(404).json({
                    message: 'No valid entry found for provided ID'
                });
            }

            res.status(200).json({
                message: 'Product deleted',
                request: {
                    type: 'POST',
                    description: 'Create new product',
                    url: 'http://localhost:3000/products',
                    body: {
                        name: 'String',
                        price: 'Number',
                        productImage: 'File'
                    }
                }
            });
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: error.message });
        });
});

module.exports = router;