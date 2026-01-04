require('dotenv').config();
const mysql = require('mysql2/promise');

async function resetDB() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

    const today = new Date().toISOString().split('T')[0];
    console.log('Today (ISO):', today);

    // Reset guest_usage to fresh state for testing
    await connection.query('DELETE FROM guest_usage');
    console.log('✅ Cleared guest_usage table');

    // Reset users daily usage
    await connection.query('UPDATE users SET daily_usage = 0, last_reset_date = ?', [today]);
    console.log('✅ Reset users daily_usage to 0');

    await connection.end();
    console.log('\n🎉 Database reset for testing. Try converting again!');
}

resetDB().catch(console.error);
