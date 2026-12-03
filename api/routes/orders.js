const express = require('express');
const mongoose = require('mongoose');
const Order = require('../models/order');
const Product = require('../models/product');

const router = express.Router();

// GET /orders
router.get('/', (req, res) => {
    Order.find()
        .select('product quantity _id')
        .exec()
        .then((orders) => {
            const response = {
                count: orders.length,
                orders: orders.map((order) => ({
                    _id: order._id,
                    product: order.product,
                    quantity: order.quantity,
                    request: {
                        type: 'GET',
                        url: `http://localhost:3000/orders/${order._id}`
                    }
                }))
            };

            res.status(200).json(response);
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: error.message });
        });
});

// POST /orders
router.post('/', (req, res) => {
    Product.findById(req.body.productID)
        .then((product) => {
            if (!product) {
                return res.status(404).json({
                    message: 'Product not found'
                });
            }

            const order = new Order({
                _id: new mongoose.Types.ObjectId(),
                product: product._id,
                quantity: req.body.quantity
            });

            return order.save()
                .then((result) => {
                    res.status(201).json({
                        message: 'Order stored',
                        createdOrder: {
                            _id: result._id,
                            product: result.product,
                            quantity: result.quantity
                        },
                        request: {
                            type: 'GET',
                            url: `http://localhost:3000/orders/${result._id}`
                        }
                    });
                });
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: error.message });
        });
});

// GET /orders/:orderID
router.get('/:orderID', (req, res) => {
    Order.findById(req.params.orderID)
        .exec()
        .then((order) => {
            if (!order) {
                return res.status(404).json({
                    message: 'Order not found'
                });
            }

            res.status(200).json({
                order: order,
                request: {
                    type: 'GET',
                    url: 'http://localhost:3000/orders'
                }
            });
        })
        .catch((error) => {
            console.error(error);
            res.status(500).json({ error: error.message });
        });
});

// DELETE /orders/:orderID
router.delete('/:orderID', (req, res) => {
    Order.deleteOne({ _id: req.params.orderID })
        .exec()
        .then((result) => {
            if (result.deletedCount === 0) {
                return res.status(404).json({
                    message: 'Order not found'
                });
            }

            res.status(200).json({
                message: 'Order deleted',
                request: {
                    type: 'POST',
                    description: 'Create new order',
                    url: 'http://localhost:3000/orders',
                    body: {
                        productID: 'ID',
                        quantity: 'Number'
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