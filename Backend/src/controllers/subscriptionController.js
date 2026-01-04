/**
 * =========================================
 * Subscription Controller
 * =========================================
 * Handles plan upgrades and payment simulation
 */

const db = require('../config/database');

/**
 * Upgrade to Plan
 * POST /api/subscription/upgrade
 * Body: { plan: 'free' | 'pro' }
 */
const upgradePlan = async (req, res) => {
    try {
        const userId = req.user.id;
        const { plan } = req.body;

        const validPlans = ['free', 'pro', 'engineer'];
        if (!validPlans.includes(plan)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid plan type'
            });
        }

        // Update user plan
        await db.execute(
            'UPDATE users SET plan_type = ? WHERE id = ?',
            [plan, userId]
        );

        res.json({
            success: true,
            message: `Successfully upgraded to ${plan.toUpperCase()} plan`,
            data: {
                currentPlan: plan
            }
        });

    } catch (error) {
        console.error('Subscription error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Error upgrading plan'
        });
    }
};

/**
 * Get Current Usage & Plan
 * GET /api/subscription/status
 */
const getStatus = async (req, res) => {
    try {
        const userId = req.user.id;

        const [rows] = await db.execute(
            'SELECT plan_type, daily_usage, last_reset_date FROM users WHERE id = ?',
            [userId]
        );

        if (rows.length === 0) return res.status(404).json({ message: 'User not found' });

        res.json({
            success: true,
            data: rows[0]
        });

    } catch (error) {
        console.error('Status error:', error.message);
        res.status(500).json({
            success: false,
            message: 'Error fetching subscription status'
        });
    }
};

module.exports = { upgradePlan, getStatus };
