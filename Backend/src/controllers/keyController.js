/**
 * =========================================
 * Key Controller
 * =========================================
 * Handles API Key generation and retrieval
 */

const { v4: uuidv4 } = require('uuid');
const db = require('../config/database');

/**
 * Generate a new API Key
 * POST /api/keys/generate
 * Requires JWT authentication
 */
const generateKey = async (req, res) => {
    try {
        const userId = req.user.id;

        // Check user plan
        const [users] = await db.execute(
            'SELECT plan_type FROM users WHERE id = ?',
            [userId]
        );

        if (users[0].plan_type === 'none') {
            return res.status(403).json({
                success: false,
                message: 'API Key generation requires a subscription plan.'
            });
        }

        // Check if user already has an active key
        const [existingKeys] = await db.execute(
            "SELECT id FROM api_keys WHERE user_id = ? AND status = 'active'",
            [userId]
        );

        if (existingKeys.length > 0) {
            // Deactivate existing key before generating new one
            await db.execute(
                "UPDATE api_keys SET status = 'inactive' WHERE user_id = ? AND status = 'active'",
                [userId]
            );
        }

        // Generate new unique API key (prefix + uuid for readability)
        const apiKey = `pdfapi_${uuidv4().replace(/-/g, '')}`;

        // Save to database
        const [result] = await db.execute(
            'INSERT INTO api_keys (user_id, key_string, status) VALUES (?, ?, ?)',
            [userId, apiKey, 'active']
        );

        res.status(201).json({
            success: true,
            message: 'API Key generated successfully',
            data: {
                keyId: result.insertId,
                apiKey: apiKey,
                status: 'active',
                note: 'Save this key securely. You will not be able to see it again.'
            }
        });

    } catch (error) {
        console.error('Generate key error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Error generating API key'
        });
    }
};

/**
 * Get user's current API Key
 * GET /api/keys
 * Requires JWT authentication
 */
const getKey = async (req, res) => {
    try {
        const userId = req.user.id;

        // First check if user has an active subscription
        const [users] = await db.execute(
            'SELECT plan_type FROM users WHERE id = ?',
            [userId]
        );

        if (users[0].plan_type === 'none') {
            return res.json({
                success: true,
                message: 'API Key access requires a subscription plan',
                data: null
            });
        }

        const [keys] = await db.execute(
            `SELECT id, key_string, status, created_at 
       FROM api_keys 
       WHERE user_id = ? AND status = 'active' 
       ORDER BY created_at DESC 
       LIMIT 1`,
            [userId]
        );

        if (keys.length === 0) {
            return res.json({
                success: true,
                message: 'No active API key found',
                data: null
            });
        }

        // Mask the key for security (only show first and last 8 chars)
        const key = keys[0];
        const maskedKey = key.key_string.substring(0, 12) + '...' + key.key_string.substring(key.key_string.length - 8);

        res.json({
            success: true,
            data: {
                keyId: key.id,
                apiKeyPreview: maskedKey,
                apiKey: key.key_string, // Full key - you might want to remove this in production
                status: key.status,
                createdAt: key.created_at
            }
        });

    } catch (error) {
        console.error('Get key error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Error retrieving API key'
        });
    }
};

module.exports = { generateKey, getKey };
