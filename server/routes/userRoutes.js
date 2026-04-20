const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');

// Admin Only routes
router.get('/', verifyToken, verifyAdmin, userController.getAllUsers);
router.get('/:id', verifyToken, userController.getUserById);
router.patch('/:id/deactivate', verifyToken, verifyAdmin, userController.deactivateUser);

module.exports = router;