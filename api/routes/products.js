const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/product');

const router = express.Router();

// 1. GET /products
router.get('/', (req, res) => {
    res.status(200).json({
        message: 'Handling GET requests to /products'
    });
});

// 2. POST /products
router.post('/', (req, res) => {
    const product = new Product({
        _id: new mongoose.Types.ObjectId(),
        name: req.body.name,
        price: req.body.price
    });

    product.save()
        .then((result) => {
            res.status(201).json({
                message: 'Product created successfully',
                createdProduct: {
                    _id: result._id,
                    name: result.name,
                    price: result.price
                },
                request: {
                    type: 'GET',
                    url: `http://localhost:3000/products/${result._id}`
                }
            });
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: error.message });
        });
});

// 3. GET /products/:productID
router.get('/:productID', (req, res) => {
    const id = req.params.productID;

    Product.findById(id)
        .select('name price _id')
        .exec()
        .then((product) => {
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
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: error.message });
        });
});

// 4. PATCH /products/:productID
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

// 5. DELETE /products/:productID
router.delete('/:productID', (req, res) => {
    res.status(200).json({
        message: 'Deleted product'
    });
});

module.exports = router;