const express = require('express');
const checkAuth = require('../middleware/check-auth');
const UserController = require('../controllers/user');

const router = express.Router();

// Rejestracja i logowanie są publiczne
router.post('/signup', UserController.user_signup);
router.post('/login', UserController.user_login);

// Usuwanie użytkownika wymaga tokena
router.delete('/:userID', checkAuth, UserController.user_delete);

module.exports = router;