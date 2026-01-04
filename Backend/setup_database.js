require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function setupDatabase() {
    let connection;
    try {
        // 1. Connect without database selected to create it
        console.log('🔌 Connecting to MySQL...');
        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
        });

        // 2. Read Schema
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        // 3. Create Database
        console.log(`🔨 Creating database '${process.env.DB_NAME}' if not exists...`);
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        await connection.query(`USE ${process.env.DB_NAME}`);

        // 4. Execute Schema (Split by semicolon to handle multiple statements if needed, though simple execution might work slightly differently depending on driver support for multiple statements. simple approach first)
        // mysql2 supports multipleStatements if configured, but let's manual split for safety or use enable config.
        // Actually, let's just create a new connection with multipleStatements: true to be safe.
        await connection.end();

        connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            multipleStatements: true
        });

        console.log('📄 Executing schema.sql...');
        await connection.query(schemaSql);

        console.log('✅ Database setup completed successfully!');
        console.log('Tables created: users, api_keys');

    } catch (error) {
        console.error('❌ Error initializing database:', error.message);
    } finally {
        if (connection) await connection.end();
    }
}

setupDatabase();
