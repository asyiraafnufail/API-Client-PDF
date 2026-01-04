/**
 * =========================================
 * API Key Middleware
 * =========================================
 * Protects the /api/v1/convert endpoint
 * User must provide valid API Key in x-api-key header
 */

const db = require('../config/database');

const apiKeyMiddleware = async (req, res, next) => {
    try {
        // Get API key from header
        const apiKey = req.headers['x-api-key'];

        if (!apiKey) {
            return res.status(401).json({
                success: false,
                message: 'API Key is required. Provide x-api-key header.'
            });
        }

        // Check if key exists and is active in database
        const [rows] = await db.execute(
            `SELECT ak.id, ak.user_id, ak.status, u.email 
       FROM api_keys ak 
       JOIN users u ON ak.user_id = u.id 
       WHERE ak.key_string = ? AND ak.status = 'active'`,
            [apiKey]
        );

        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid or inactive API Key'
            });
        }

        // Attach key info to request for logging/tracking
        req.apiKey = {
            id: rows[0].id,
            userId: rows[0].user_id,
            userEmail: rows[0].email
        };

        next();
    } catch (error) {
        console.error('API Key validation error:', error.message);
        return res.status(500).json({
            success: false,
            message: 'Error validating API Key'
        });
    }
};

module.exports = apiKeyMiddleware;
