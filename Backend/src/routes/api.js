/**
 * =========================================
 * API Routes
 * =========================================
 * Combines all API endpoints
 */

const express = require('express');
const router = express.Router();

// Middleware
const authMiddleware = require('../middleware/authMiddleware');
const apiKeyMiddleware = require('../middleware/apiKeyMiddleware');

// Controllers
const authController = require('../controllers/authController');
const keyController = require('../controllers/keyController');
const convertController = require('../controllers/convertController');
const subscriptionController = require('../controllers/subscriptionController');

// Helper to make Auth Middleware Optional (for Guest access logic in controller)
const optionalAuth = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return next(); // No token, proceed as guest
    authMiddleware(req, res, next);
};

// ===========================================
// Public Routes
// ===========================================

router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Conversion (Public + Auth + API Key hybrid)
// apiKeyMiddleware removed here because convertController handles all 3 auth types internally
router.post(
    '/v1/convert',
    optionalAuth,
    convertController.upload.single('image'),
    convertController.handleMulterError,
    convertController.convertToPdf
);

// ===========================================
// Protected Routes (JWT Required)
// ===========================================

// API Key Management
router.post('/keys/generate', authMiddleware, keyController.generateKey);
router.get('/keys', authMiddleware, keyController.getKey);

// Subscription Management
router.post('/subscription/upgrade', authMiddleware, subscriptionController.upgradePlan);
router.get('/subscription/status', authMiddleware, subscriptionController.getStatus);

module.exports = router;
