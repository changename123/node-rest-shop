// api/routes/orders.js

const express = require('express');
const router = express.Router(); 

// 1. GET /orders (Pobieranie listy zamówień)
router.get('/', (req, res, next) => {
    res.status(200).json({
        message: 'Orders were fetched' //
    });
});

// 2. POST /orders (Składanie nowego zamówienia)
router.post('/', (req, res, next) => {
    
    // Status 201: Utworzono zasób
    res.status(201).json({ //
        message: 'Order was created'
    });
});

// 3. GET /orders/:orderID (Szczegóły zamówienia)
router.get('/:orderID', (req, res, next) => {
    const id = req.params.orderID;
    res.status(200).json({
        message: 'Order details',
        orderId: id //
    });
});

// 4. DELETE /orders/:orderID (Anulowanie zamówienia)
router.delete('/:orderID', (req, res, next) => {
    res.status(200).json({
        message: 'Order deleted' //
    });
});

module.exports = router;
