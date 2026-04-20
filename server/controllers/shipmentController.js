const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Function to generate unique tracking number
const generateTrackingNumber = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `TRACK-${timestamp}-${randomPart}`;
};

// Book a new shipment
exports.bookShipment = async (req, res) => {
  try {
    const {
      recipient_name,
      recipient_phone,
      recipient_email,
      recipient_address,
      recipient_city,
      recipient_state,
      recipient_zip,
      package_weight,
      package_dimensions,
      package_description,
      shipment_type = 'standard',
      special_instructions = '',
      shipping_cost,
    } = req.body;

    // Validate input
    if (!recipient_name || !recipient_phone || !recipient_address) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const trackingNumber = generateTrackingNumber();

    const connection = await pool.getConnection();

    // Insert shipment
    const [result] = await connection.execute(
      `INSERT INTO shipments 
       (tracking_number, sender_id, recipient_name, recipient_phone, recipient_email, 
        recipient_address, recipient_city, recipient_state, recipient_zip, 
        package_weight, package_dimensions, package_description, shipment_type, 
        special_instructions, shipping_cost, current_status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'booked')`,
      [
        trackingNumber,
        req.userId,
        recipient_name,
        recipient_phone,
        recipient_email,
        recipient_address,
        recipient_city,
        recipient_state,
        recipient_zip,
        package_weight,
        package_dimensions,
        package_description,
        shipment_type,
        special_instructions,
        shipping_cost,
      ]
    );

    const shipmentId = result.insertId;

    // Add status to timeline
    await connection.execute(
      `INSERT INTO shipment_status_timeline (shipment_id, status, location, notes, updated_by) 
       VALUES (?, 'booked', ?, 'Shipment booked', ?)`,
      [shipmentId, 'Local Hub', req.userId]
    );

    connection.release();

    res.status(201).json({
      message: 'Shipment booked successfully',
      shipmentId,
      tracking_number: trackingNumber,
    });
  } catch (error) {
    console.error('Book shipment error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get shipments for customer
exports.getCustomerShipments = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM shipments WHERE sender_id = ?';
    const params = [req.userId];

    if (status) {
      query += ' AND current_status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const connection = await pool.getConnection();
    const [shipments] = await connection.execute(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM shipments WHERE sender_id = ?';
    const countParams = [req.userId];
    if (status) {
      countQuery += ' AND current_status = ?';
      countParams.push(status);
    }

    const [countResult] = await connection.execute(countQuery, countParams);
    connection.release();

    res.json({
      total: countResult[0].total,
      page: parseInt(page),
      limit: parseInt(limit),
      shipments,
    });
  } catch (error) {
    console.error('Get customer shipments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get shipment by tracking number
exports.getShipmentByTracking = async (req, res) => {
  try {
    const { tracking_number } = req.params;

    const connection = await pool.getConnection();
    const [shipments] = await connection.execute(
      'SELECT * FROM shipments WHERE tracking_number = ?',
      [tracking_number]
    );

    if (shipments.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Shipment not found' });
    }

    const shipment = shipments[0];

    // Get status timeline
    const [timeline] = await connection.execute(
      'SELECT status, location, notes, created_at FROM shipment_status_timeline WHERE shipment_id = ? ORDER BY created_at ASC',
      [shipment.id]
    );

    connection.release();

    res.json({
      shipment,
      timeline,
    });
  } catch (error) {
    console.error('Get shipment by tracking error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all shipments (Admin only)
exports.getAllShipments = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = 'SELECT * FROM shipments';
    const params = [];

    if (status) {
      query += ' WHERE current_status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const connection = await pool.getConnection();
    const [shipments] = await connection.execute(query, params);

    // Get total count
    let countQuery = 'SELECT COUNT(*) as total FROM shipments';
    if (status) {
      countQuery += ' WHERE current_status = ?';
    }

    const countParams = status ? [status] : [];
    const [countResult] = await connection.execute(countQuery, countParams);
    connection.release();

    res.json({
      total: countResult[0].total,
      page: parseInt(page),
      limit: parseInt(limit),
      shipments,
    });
  } catch (error) {
    console.error('Get all shipments error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Admin: Update shipment status
exports.updateShipmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, location, notes, proof_of_delivery } = req.body;

    const validStatuses = ['booked', 'picked_up', 'in_transit', 'out_for_delivery', 'delivered', 'cancelled'];
    
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const connection = await pool.getConnection();

    // Get current shipment
    const [shipment] = await connection.execute(
      'SELECT * FROM shipments WHERE id = ?',
      [id]
    );

    if (shipment.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Shipment not found' });
    }

    // Update shipment status
    const updateData = { current_status: status };
    
    if (status === 'picked_up') {
      updateData.picked_up_at = new Date();
    } else if (status === 'delivered') {
      updateData.delivered_at = new Date();
      if (proof_of_delivery) {
        updateData.proof_of_delivery = proof_of_delivery;
      }
    }

    let updateQuery = 'UPDATE shipments SET current_status = ?';
    const updateParams = [status];

    if (status === 'picked_up') {
      updateQuery += ', picked_up_at = NOW()';
    } else if (status === 'delivered') {
      updateQuery += ', delivered_at = NOW()';
      if (proof_of_delivery) {
        updateQuery += ', proof_of_delivery = ?';
        updateParams.push(proof_of_delivery);
      }
    }

    updateQuery += ' WHERE id = ?';
    updateParams.push(id);

    await connection.execute(updateQuery, updateParams);

    // Add to timeline
    await connection.execute(
      `INSERT INTO shipment_status_timeline (shipment_id, status, location, notes, updated_by) 
       VALUES (?, ?, ?, ?, ?)`,
      [id, status, location || 'N/A', notes || '', req.userId]
    );

    connection.release();

    res.json({
      message: 'Shipment status updated successfully',
      status,
    });
  } catch (error) {
    console.error('Update shipment status error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get shipment timeline
exports.getShipmentTimeline = async (req, res) => {
  try {
    const { shipmentId } = req.params;

    const connection = await pool.getConnection();
    const [timeline] = await connection.execute(
      'SELECT status, location, notes, created_at FROM shipment_status_timeline WHERE shipment_id = ? ORDER BY created_at ASC',
      [shipmentId]
    );

    connection.release();

    res.json({
      total: timeline.length,
      timeline,
    });
  } catch (error) {
    console.error('Get timeline error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get shipment statistics (Admin)
exports.getStatistics = async (req, res) => {
  try {
    const connection = await pool.getConnection();

    // Total shipments
    const [totalResult] = await connection.execute('SELECT COUNT(*) as total FROM shipments');

    // Shipments by status
    const [statusResult] = await connection.execute(
      `SELECT current_status, COUNT(*) as count FROM shipments GROUP BY current_status`
    );

    // Revenue
    const [revenueResult] = await connection.execute(
      `SELECT SUM(shipping_cost) as total_revenue FROM shipments WHERE payment_status = 'completed'`
    );

    connection.release();

    res.json({
      total_shipments: totalResult[0].total,
      by_status: statusResult,
      total_revenue: revenueResult[0].total_revenue || 0,
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};