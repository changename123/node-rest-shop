// api/routes/orders.js

const express = require('express');
const router = express.Router();

// 1. GET /orders
router.get('/', (req, res) => {
    res.status(200).json({
        message: 'Orders were fetched'
    });
});

// 2. POST /orders
router.post('/', (req, res) => {
    const order = {
        productId: req.body.productID,
        quantity: req.body.quantity
    };

    res.status(201).json({
        message: 'Order was created',
        order: order
    });
});

// 3. GET /orders/:orderID
router.get('/:orderID', (req, res) => {
    const id = req.params.orderID;

    res.status(200).json({
        message: 'Order details',
        orderId: id
    });
});

// 4. DELETE /orders/:orderID
router.delete('/:orderID', (req, res) => {
    res.status(200).json({
        message: 'Order deleted'
    });
});

module.exports = router;