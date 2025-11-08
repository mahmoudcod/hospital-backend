const mysql = require('mysql2/promise');
require('dotenv').config();

const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'hospital_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

let pool;

async function connectDb() {
    try {
        pool = mysql.createPool(config);
        // Test the connection
        const connection = await pool.getConnection();
        console.log('Connected to MySQL Database');
        connection.release();
    } catch (err) {
        console.error('Database connection failed:', err);
        process.exit(1);
    }
}

function getPool() {
    if (!pool) {
        throw new Error('Database pool not initialized. Call connectDb() first.');
    }
    return pool;
}

module.exports = {
    connectDb,
    getPool
};
