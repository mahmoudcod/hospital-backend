const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let db;

async function connectDb() {
    if (!db) {
        db = await open({
            filename: './hospital.db',
            driver: sqlite3.Database
        });
        await db.exec(`CREATE TABLE IF NOT EXISTS patients (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            national_id TEXT,
            passport TEXT,
            name TEXT NOT NULL,
            age INTEGER NOT NULL,
            phone_number TEXT,
            department TEXT,
            status TEXT,
            is_emergency BOOLEAN DEFAULT 0,
            referred_from TEXT,
            referring_doctor TEXT
        )`);
    }
    return db;
}

module.exports = connectDb;
