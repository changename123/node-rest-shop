// api/routes/products.js

const express = require('express');
// Inicjalizacja routera (specjalny obiekt obsługujący trasy)
const router = express.Router(); 

// 1. Obsługa GET /products (Pobieranie wszystkich produktów)
// Używamy ścieżki '/', ponieważ w app.js zostanie ona połączona z '/products'
router.get('/', (req, res, next) => {
    res.status(200).json({
        message: 'Handling GET requests to /products' //
    });
});

// 2. Obsługa POST /products (Tworzenie nowego produktu)
router.post('/', (req, res, next) => {

    // Status 201 oznacza "Utworzono zasób" (Resource Created)
    res.status(201).json({ 
        message: 'Handling POST requests to /products',  
    });
});

// 3. Obsługa GET /products/:productID (Pobieranie pojedynczego produktu)
// Użycie ":productID" tworzy zmienny segment URL, który może być dowolną wartością
router.get('/:productID', (req, res, next) => {
    // Pobranie wartości zmiennego segmentu z obiektu req.params
    const id = req.params.productID; 

    if (id === 'special') {
        // Przykład logiki warunkowej na podstawie ID,
        res.status(200).json({
            message: 'You discovered the special ID', 
            id: id
        });
    } else {
        res.status(200).json({
            message: 'You passed an ID', 
            id: id // Zwrócenie odebranego ID
        });
    }
});

// 4. Obsługa PATCH /products/:productID (Aktualizacja)
// PATCH oznacza częściową modyfikację
router.patch('/:productID', (req, res, next) => {
    res.status(200).json({
        message: 'Updated product' //
    });
});

// 5. Obsługa DELETE /products/:productID (Usuwanie)
router.delete('/:productID', (req, res, next) => {
    res.status(200).json({
        message: 'Deleted product' //
    });
});

// Eksportujemy router, aby app.js mógł go użyć
module.exports = router; 
