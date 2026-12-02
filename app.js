// app.js (Finalny widok)

const express = require('express');
const app = express();

// --- Importowanie Routerów ---
const productRoutes = require('./api/routes/products'); 
const orderRoutes = require('./api/routes/orders'); 

// --- Routing ---
app.use('/products', productRoutes); 
app.use('/orders', orderRoutes); 

// --- Obsługa Błędów 404 ---
app.use((req, res, next) => {
    const error = new Error('Not found'); 
    error.status = 404; 
    next(error); 
});

// --- Ogólny Handler Błędów ---
app.use((error, req, res, next) => {
    res.status(error.status || 500); 
    res.json({
        error: {
            message: error.message 
        }
    });
});

module.exports = app;
