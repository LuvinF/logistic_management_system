const pool = require('../config/database');

// Get all users (admin only)
exports.getAllUsers = async (req, res) => {
    try{
        const connection = await pool.getConnection();
        const [users] = await connection.execute(
            'SELECT id, name, email, phone, role, is_active, created_at FROM users ORDER by created_at DESC'
        );
        connection.release();

        res.json({
            total: users.length,
            users,
        });
    } catch (error){
        console.error('Get users error:', error);
        res.status(500).json({message: 'Server error', error: error.message});
    }
};

//Get user by ID
exports.getUserById = async (req, res) => {
    try{
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [users] = await connection.execute(
            'SELECT id, name, email, phone, role, address, city, zip_code, created_at FROM users WHERE id = ?',
            [id]
        );
        connection.release();

        if (users.length === 0){
            return res.status(404).json({ message: 'User not found'});
        }

        res.json(users[0]);
    } catch (error){
        console.error('Get user by ID error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Deactive user (Admin only)
exports.deactivateUser = async (req, res) => {
    try{
        const { id } = req.params;
        const connection = await pool.getConnection();

        await connection.execute(
            'UPDATE users SET is_active = FALSE WHERE id = >',
            [id]
        );

        connection.release();
        res.json({ message: 'User deactivated successfully' });
    } catch (error){
        console.error('Deactive user error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};