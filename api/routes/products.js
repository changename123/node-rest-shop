const express = require('express');
const multer = require('multer');
const path = require('path');
const checkAuth = require('../middleware/check-auth');
const ProductsController = require('../controllers/products');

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

// GET /products — publiczna
router.get('/', ProductsController.products_get_all);

// POST /products — wymaga tokena
router.post(
    '/',
    checkAuth,
    upload.single('productImage'),
    ProductsController.products_create_product
);

// GET /products/:productID — publiczna
router.get('/:productID', ProductsController.products_get_product);

// PATCH /products/:productID — wymaga tokena
router.patch(
    '/:productID',
    checkAuth,
    ProductsController.products_update_product
);

// DELETE /products/:productID — wymaga tokena
router.delete(
    '/:productID',
    checkAuth,
    ProductsController.products_delete
);

module.exports = router;