const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipmentController');
const { verifyToken, verifyAdmin } = require('../middleware/auth');
const { validateShipment, validateStatusUpdate } = require('../middleware/validation');

// Customer routes
router.post('/', verifyToken, validateShipment, shipmentController.bookShipment);
router.get('/my-shipments', verifyToken, shipmentController.getCustomerShipments);
router.get('/track/:tracking_number', shipmentController.getShipmentByTracking);
router.get('/timeline/:shipmentId', shipmentController.getShipmentTimeline);

// Admin routes
router.get('/', verifyToken, verifyAdmin, shipmentController.getAllShipments);
router.put('/:id/status', verifyToken, verifyAdmin, validateStatusUpdate, shipmentController.updateShipmentStatus);
router.get('/stats', verifyToken, verifyAdmin, shipmentController.getStatistics);

module.exports = router;