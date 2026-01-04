/**
 * =========================================
 * Convert Controller
 * =========================================
 * RATE LIMITING LOGIC:
 * - Guest (no login, no API key): 3/day per IP
 * - Basic (login, plan='none'): 10/day per USER
 * - Free Plan: 100/day per USER
 * - Pro Plan: 500/day per USER  
 * - Engineer: 100,000/day per USER
 * 
 * ANTI-BYPASS: IP is always tracked. After logout, guest limit = MIN(3, remaining IP quota)
 */

const multer = require('multer');
const path = require('path');
const fs = require('fs');
const PDFDocument = require('pdfkit');
const db = require('../config/database');

// Configure multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../../uploads');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (['image/jpeg', 'image/jpg', 'image/png'].includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only JPG and PNG images are allowed'), false);
    }
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024 } });

/**
 * Get today's date as YYYY-MM-DD string (local time)
 */
function getToday() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

/**
 * Get or create IP usage, properly handling date reset
 */
async function getIpUsage(ip) {
    const today = getToday();

    // Use INSERT ... ON DUPLICATE KEY UPDATE for atomic upsert
    await db.execute(
        `INSERT INTO guest_usage (ip_address, daily_usage, last_reset_date) 
         VALUES (?, 0, ?)
         ON DUPLICATE KEY UPDATE 
         daily_usage = IF(DATE(last_reset_date) < ?, 0, daily_usage),
         last_reset_date = IF(DATE(last_reset_date) < ?, ?, last_reset_date)`,
        [ip, today, today, today, today]
    );

    const [rows] = await db.execute('SELECT daily_usage FROM guest_usage WHERE ip_address = ?', [ip]);
    return rows[0]?.daily_usage || 0;
}

/**
 * Increment IP usage
 */
async function incrementIpUsage(ip) {
    const today = getToday();
    await db.execute(
        'UPDATE guest_usage SET daily_usage = daily_usage + 1, last_reset_date = ? WHERE ip_address = ?',
        [today, ip]
    );
}

/**
 * Convert image to PDF
 */
const convertToPdf = async (req, res) => {
    let imagePath = null;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const today = getToday();

    try {
        // Get current IP usage
        const ipDailyUsage = await getIpUsage(ip);

        // Identify user
        const apiKey = req.headers['x-api-key'];
        let user = req.user;
        let isGuest = true;
        let limit = 3;
        let effectiveUsage = ipDailyUsage;

        console.log(`\n[CONVERT] IP=${ip}, IPUsage=${ipDailyUsage}, HasAPIKey=${!!apiKey}, HasJWT=${!!user}`);

        // Strategy A: API Key
        if (apiKey) {
            const [keys] = await db.execute(
                `SELECT u.id, u.plan_type, u.daily_usage, u.last_reset_date 
                 FROM api_keys ak JOIN users u ON ak.user_id = u.id 
                 WHERE ak.key_string = ? AND ak.status = 'active'`,
                [apiKey]
            );

            if (keys.length === 0) {
                if (req.file) fs.unlinkSync(req.file.path);
                return res.status(401).json({ success: false, message: 'API Key is invalid' });
            }

            user = keys[0];
            if (user.plan_type === 'none') {
                if (req.file) fs.unlinkSync(req.file.path);
                return res.status(403).json({ success: false, message: 'API Key requires subscription plan' });
            }
            isGuest = false;
        }
        // Strategy B: JWT Token (logged in via UI)
        else if (user) {
            const [users] = await db.execute(
                'SELECT id, plan_type, daily_usage, last_reset_date FROM users WHERE id = ?',
                [user.id]
            );
            if (users.length === 0) {
                if (req.file) fs.unlinkSync(req.file.path);
                return res.status(401).json({ success: false, message: 'User not found' });
            }
            user = users[0];
            isGuest = false;
        }
        // Strategy C: Guest (no auth)
        // isGuest remains true, limit = 3, effectiveUsage = ipDailyUsage

        // Determine limit and effective usage
        if (!isGuest) {
            // Reset user usage if new day
            const userLastReset = user.last_reset_date
                ? `${new Date(user.last_reset_date).getFullYear()}-${String(new Date(user.last_reset_date).getMonth() + 1).padStart(2, '0')}-${String(new Date(user.last_reset_date).getDate()).padStart(2, '0')}`
                : '';

            if (userLastReset !== today) {
                user.daily_usage = 0;
            }

            if (user.plan_type === 'none') limit = 10;
            else if (user.plan_type === 'free') limit = 100;
            else if (user.plan_type === 'pro') limit = 500;
            else if (user.plan_type === 'engineer') limit = 100000;

            effectiveUsage = user.daily_usage;
        }

        console.log(`[LIMIT] isGuest=${isGuest}, limit=${limit}, effectiveUsage=${effectiveUsage}`);

        // Check limit
        if (effectiveUsage >= limit) {
            if (req.file) fs.unlinkSync(req.file.path);
            const msg = isGuest
                ? 'Guest limit reached (3/day). Please login for more conversions.'
                : `Daily limit reached (${limit}). Please upgrade your plan.`;
            return res.status(429).json({ success: false, message: msg });
        }

        // Validate file
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'No image file uploaded' });
        }

        // Increment usage BEFORE generating PDF
        await incrementIpUsage(ip); // Always track IP

        if (!isGuest) {
            await db.execute(
                'UPDATE users SET daily_usage = daily_usage + 1, last_reset_date = ? WHERE id = ?',
                [today, user.id]
            );
        }

        // Generate PDF
        imagePath = req.file.path;
        const originalName = path.parse(req.file.originalname).name;

        const doc = new PDFDocument({ autoFirstPage: false });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${originalName}.pdf"`);
        res.setHeader('X-RateLimit-Limit', limit);
        res.setHeader('X-RateLimit-Remaining', Math.max(0, limit - effectiveUsage - 1));

        doc.pipe(res);

        const img = doc.openImage(imagePath);
        doc.addPage({ size: [Math.max(img.width, 595), Math.max(img.height, 842)] });
        doc.image(imagePath, (Math.max(img.width, 595) - img.width) / 2, (Math.max(img.height, 842) - img.height) / 2);
        doc.end();

        res.on('finish', () => {
            if (imagePath && fs.existsSync(imagePath)) fs.unlink(imagePath, () => { });
        });

    } catch (error) {
        console.error('Convert error:', error);
        if (imagePath && fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
        if (!res.headersSent) {
            res.status(500).json({ success: false, message: 'Conversion failed', error: error.message });
        }
    }
};

const handleMulterError = (err, req, res, next) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    next();
};

module.exports = { upload, convertToPdf, handleMulterError };
