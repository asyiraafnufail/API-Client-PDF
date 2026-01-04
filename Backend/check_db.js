require('dotenv').config();
const mysql = require('mysql2/promise');

async function checkDB() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

    console.log('\n=== GUEST_USAGE TABLE ===');
    const [guests] = await connection.query('SELECT * FROM guest_usage');
    console.table(guests);

    console.log('\n=== USERS TABLE (usage columns) ===');
    const [users] = await connection.query('SELECT id, email, plan_type, daily_usage, last_reset_date FROM users');
    console.table(users);

    await connection.end();
}

checkDB().catch(console.error);
