// api/routes/products.js

const express = require('express');
const router = express.Router();

// 1. GET /products
router.get('/', (req, res) => {
    res.status(200).json({
        message: 'Handling GET requests to /products'
    });
});

// 2. POST /products
router.post('/', (req, res) => {
    const product = {
        name: req.body.name,
        price: req.body.price
    };

    res.status(201).json({
        message: 'Handling POST requests to /products',
        createdProduct: product
    });
});

// 3. GET /products/:productID
router.get('/:productID', (req, res) => {
    const id = req.params.productID;

    if (id === 'special') {
        res.status(200).json({
            message: 'You discovered the special ID',
            id: id
        });
    } else {
        res.status(200).json({
            message: 'You passed an ID',
            id: id
        });
    }
});

// 4. PATCH /products/:productID
router.patch('/:productID', (req, res) => {
    res.status(200).json({
        message: 'Updated product'
    });
});

// 5. DELETE /products/:productID
router.delete('/:productID', (req, res) => {
    res.status(200).json({
        message: 'Deleted product'
    });
});

module.exports = router;