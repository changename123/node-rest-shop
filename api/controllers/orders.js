const Order = require('../models/order');
const Product = require('../models/product');

const orders_get_all = async (req, res) => {
    try {
        const orders = await Order.find()
            .select('product quantity _id')
            .populate('product', 'name price');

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
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const orders_create_order = async (req, res) => {
    try {
        const product = await Product.findById(req.body.productID);

        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        const order = new Order({
            product: product._id,
            quantity: req.body.quantity
        });

        const result = await order.save();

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
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const orders_get_order = async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderID)
            .select('product quantity _id')
            .populate('product', 'name price');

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
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

const orders_delete_order = async (req, res) => {
    try {
        const result = await Order.deleteOne({
            _id: req.params.orderID
        });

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
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    orders_get_all,
    orders_create_order,
    orders_get_order,
    orders_delete_order
};