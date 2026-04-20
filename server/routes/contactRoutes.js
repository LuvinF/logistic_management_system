const express = require('express');
const router = express.Router();
const contactController = require ('../controllers/contactController');
const { verifyToken } = require('../middleware/auth');
const { validateContact } = require('../middleware/validation');

//Protected routes
router.post('/', verifyToken, validateContact, contactController.addContact);
router.get('/', verifyToken, contactController.getUserContacts);
router.put('/:id', verifyToken, validateContact, contactController.updateContact);
router.delete('/:id', verifyToken, contactController.deleteContact);

module.exports = router;