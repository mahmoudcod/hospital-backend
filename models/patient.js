const connectDb = require('../config/db');

class Patient {
    static async create(patientData) {
        const db = await connectDb();
        const { national_id, passport, name, age, phone_number, department, status, is_emergency, referred_from, referring_doctor } = patientData;
        if (!is_emergency && !national_id && !passport) {
            throw new Error('Either national_id or passport is required for non-emergency cases');
        }
        const result = await db.run(
            'INSERT INTO patients (national_id, passport, name, age, phone_number, department, status, is_emergency, referred_from, referring_doctor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [national_id || null, passport || null, name, age, phone_number, department, status, is_emergency || false, referred_from, referring_doctor]
        );
        return { id: result.lastID, ...patientData };
    }

    static async findAll() {
        const db = await connectDb();
        return db.all('SELECT * FROM patients');
    }

    static async findById(id) {
        const db = await connectDb();
        return db.get('SELECT * FROM patients WHERE id = ?', [id]);
    }

    static async update(id, patientData) {
        const db = await connectDb();
        const { national_id, passport, name, age, phone_number, department, status, is_emergency, referred_from, referring_doctor } = patientData;
        if (!is_emergency && !national_id && !passport) {
            throw new Error('Either national_id or passport is required for non-emergency cases');
        }
        const result = await db.run(
            'UPDATE patients SET national_id = ?, passport = ?, name = ?, age = ?, phone_number = ?, department = ?, status = ?, is_emergency = ?, referred_from = ?, referring_doctor = ? WHERE id = ?',
            [national_id || null, passport || null, name, age, phone_number, department, status, is_emergency || false, referred_from, referring_doctor, id]
        );
        return result.changes > 0 ? { id, ...patientData } : null;
    }

    static async delete(id) {
        const db = await connectDb();
        const result = await db.run('DELETE FROM patients WHERE id = ?', [id]);
        return result.changes > 0;
    }

    static async search(query) {
        const db = await connectDb();
        const searchPattern = `%${query}%`;
        return db.all(
            'SELECT * FROM patients WHERE name LIKE ? OR department LIKE ? OR national_id LIKE ? OR passport LIKE ? OR phone_number LIKE ? OR referred_from LIKE ? OR referring_doctor LIKE ?',
            [searchPattern, searchPattern, searchPattern, searchPattern, searchPattern, searchPattern, searchPattern]
        );
    }
}

module.exports = Patient;
