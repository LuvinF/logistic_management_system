const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/database');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const contactRoutes = require('./routes/contactRoutes');
const shipmentRoutes = require('./routes/shipmentRoutes');

const app = express();

//Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/contacts', contactRoutes);
app.use('./api/shipment', shipmentRoutes);

// test route
app.get('/api/test', (req, res) => {
    res.json({
        message: 'Server is running successfully',
        timestamp: new Date(),
        status: 'OK',
    });
});

// Health Check Route
app.get('/api/health', async (req, res) => {
    try{
        const connection = await pool.getConnection();
        await connection.executeQuery('SELECT 1');
        connection.release();

        res.json({
            status: 'OK',
            message: 'Server and database are healthy',
            timestamp: new Date(),
        });
    } catch (error){
        res.status(500).json({
            status: 'ERROR',
            message: 'Database Connection Failed',
            error: error.message,
        });
    }
});

// 404 Route
app.use((req, res) => {
    res.status(404).json({ message: 'Route not Found' });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(err.status || 500).json({
        message: err.message,
        status: 'ERROR',
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on ${process.env.APP_URL}`)
});