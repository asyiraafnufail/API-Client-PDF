/**
 * =========================================
 * Image to PDF Converter API - Server Entry
 * =========================================
 * Simple monolith backend for converting images to PDF
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

// Import routes
const apiRoutes = require('./src/routes/api');

const app = express();
const PORT = process.env.PORT || 5500;

// ===========================================
// Middleware
// ===========================================

// Enable CORS for frontend access
app.use(cors({
    origin: '*', // In production, specify your frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key']
}));

// Parse JSON bodies
app.use(express.json());

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// ===========================================
// Routes
// ===========================================

// Health check endpoint
app.get('/', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Image to PDF Converter API is running',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            keys: '/api/keys',
            convert: '/api/v1/convert'
        }
    });
});

// API Routes
app.use('/api', apiRoutes);

// ===========================================
// Error Handling
// ===========================================

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

// ===========================================
// Start Server
// ===========================================

app.listen(PORT, () => {
    console.log(`
  =========================================
  🚀 Server running on http://localhost:${PORT}
  =========================================
  
  Available endpoints:
  - POST /api/auth/register  - Register new user
  - POST /api/auth/login     - Login user
  - POST /api/keys/generate  - Generate API Key (JWT required)
  - GET  /api/keys           - Get user's API Key (JWT required)
  - POST /api/v1/convert     - Convert image to PDF (API Key required)
  
  `);
});

module.exports = app;
