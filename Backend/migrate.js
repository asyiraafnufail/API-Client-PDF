require('dotenv').config();
const mysql = require('mysql2/promise');

async function migrateDatabase() {
    let connection;
    try {
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            multipleStatements: true
        });

        console.log('🔄 Starting Database Migration...');

        // 1. Add columns to users table
        try {
            await connection.query(`
        ALTER TABLE users 
        ADD COLUMN plan_type ENUM('none', 'free', 'pro', 'engineer') DEFAULT 'none',
        ADD COLUMN daily_usage INT DEFAULT 0,
        ADD COLUMN last_reset_date DATE DEFAULT (CURRENT_DATE);
      `);
            console.log('✅ Added plan/usage columns to users table.');
        } catch (err) {
            if (err.code === 'ER_DUP_FIELDNAME') {
                console.log('ℹ️ Users table columns already exist.');
            } else {
                throw err;
            }
        }

        // 2. Create guest_usage table
        await connection.query(`
      CREATE TABLE IF NOT EXISTS guest_usage (
        ip_address VARCHAR(45) PRIMARY KEY,
        daily_usage INT DEFAULT 0,
        last_reset_date DATE DEFAULT (CURRENT_DATE),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log('✅ Created guest_usage table.');

        console.log('🎉 Migration completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error.message);
    } finally {
        if (connection) await connection.end();
    }
}

migrateDatabase();
