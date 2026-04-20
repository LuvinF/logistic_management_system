const { body, validationResult } = require('express-validator');

// Register Validation
exports.validateRegister = [
    body('name').notEmpty().trim().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone').matches(/^[0-9]{10,15}$/).withMessage('Valid phone number is required'),
    body('password').isLength({ min : 6 }).withMessage('Password must be at least 6 characters'),
];


//Login Validation
exports.validateLogin = [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
];

// Contact Validation
exports.validateContact = [
  body('contact_name').notEmpty().trim().withMessage('Contact name is required'),
  body('contact_phone').matches(/^[0-9]{10,15}$/).withMessage('Valid phone number is required'),
  body('contact_email').isEmail().optional().withMessage('Valid email is required'),
  body('contact_address').notEmpty().trim().withMessage('Address is required'),
  body('contact_city').notEmpty().trim().withMessage('City is required'),
  body('contact_state').notEmpty().trim().withMessage('State is required'),
  body('contact_zip').notEmpty().withMessage('Zip code is required'),
];

// Shipment Validation
exports.validateShipment = [
  body('recipient_name').notEmpty().trim().withMessage('Recipient name is required'),
  body('recipient_phone').matches(/^[0-9]{10,15}$/).withMessage('Valid phone number is required'),
  body('recipient_email').isEmail().optional().withMessage('Valid email is required'),
  body('recipient_address').notEmpty().trim().withMessage('Recipient address is required'),
  body('recipient_city').notEmpty().trim().withMessage('City is required'),
  body('recipient_state').notEmpty().trim().withMessage('State is required'),
  body('recipient_zip').notEmpty().withMessage('Zip code is required'),
  body('shipment_type').isIn(['standard', 'express', 'overnight']).withMessage('Invalid shipment type'),
  body('shipping_cost').isFloat({ min: 0 }).withMessage('Valid shipping cost is required'),
];

// Update Status Validation
exports.validateStatusUpdate = [
  body('status').isIn(['booked', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'cancelled']).withMessage('Invalid status'),
];