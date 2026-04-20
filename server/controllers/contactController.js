const pool = require('../config/database');

// Add contact for user
exports.addContact = async (req, res) => {
  try {
    const { contact_name, contact_phone, contact_email, contact_address, contact_city, contact_state, contact_zip, is_primary } = req.body;

    const connection = await pool.getConnection();
    const [result] = await connection.execute(
      `INSERT INTO contacts 
       (user_id, contact_name, contact_phone, contact_email, contact_address, contact_city, contact_state, contact_zip, is_primary) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.userId, contact_name, contact_phone, contact_email, contact_address, contact_city, contact_state, contact_zip, is_primary ? 1 : 0]
    );

    connection.release();
    res.status(201).json({
      message: 'Contact added successfully',
      contactId: result.insertId,
    });
  } catch (error) {
    console.error('Add contact error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all contacts for user
exports.getUserContacts = async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [contacts] = await connection.execute(
      'SELECT * FROM contacts WHERE user_id = ? ORDER BY is_primary DESC, created_at DESC',
      [req.userId]
    );
    connection.release();

    res.json({
      total: contacts.length,
      contacts,
    });
  } catch (error) {
    console.error('Get contacts error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update contact
exports.updateContact = async (req, res) => {
  try {
    const { id } = req.params;
    const { contact_name, contact_phone, contact_email, contact_address, contact_city, contact_state, contact_zip, is_primary } = req.body;

    const connection = await pool.getConnection();

    // Verify contact belongs to user
    const [contacts] = await connection.execute(
      'SELECT id FROM contacts WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (contacts.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Contact not found' });
    }

    await connection.execute(
      `UPDATE contacts SET contact_name = ?, contact_phone = ?, contact_email = ?, contact_address = ?, contact_city = ?, contact_state = ?, contact_zip = ?, is_primary = ? WHERE id = ?`,
      [contact_name, contact_phone, contact_email, contact_address, contact_city, contact_state, contact_zip, is_primary ? 1 : 0, id]
    );

    connection.release();
    res.json({ message: 'Contact updated successfully' });
  } catch (error) {
    console.error('Update contact error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete contact
exports.deleteContact = async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();

    const [contacts] = await connection.execute(
      'SELECT id FROM contacts WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (contacts.length === 0) {
      connection.release();
      return res.status(404).json({ message: 'Contact not found' });
    }

    await connection.execute('DELETE FROM contacts WHERE id = ?', [id]);
    connection.release();

    res.json({ message: 'Contact deleted successfully' });
  } catch (error) {
    console.error('Delete contact error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};