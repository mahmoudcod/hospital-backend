const { getPool } = require('../config/db');

class Patient {
    static async create(patientData) {
        const { national_id, passport, name, age, phone_number, department, status, is_emergency, referred_from, referring_doctor } = patientData;
        const pool = getPool();

        // Validate: if not emergency, either national_id or passport must be provided
        if (!is_emergency && !national_id && !passport) {
            throw new Error('Either national_id or passport is required for non-emergency cases');
        }

        const [result] = await pool.query(
            'INSERT INTO patients (national_id, passport, name, age, phone_number, department, status, is_emergency, referred_from, referring_doctor) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [national_id || null, passport || null, name, age, phone_number, department, status, is_emergency || false, referred_from, referring_doctor]
        );
        return { id: result.insertId, ...patientData };
    }

    static async findAll() {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM patients');
        return rows;
    }

    static async findById(id) {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM patients WHERE id = ?', [id]);
        return rows[0];
    }

    static async update(id, patientData) {
        const { national_id, passport, name, age, phone_number, department, status, is_emergency, referred_from, referring_doctor } = patientData;
        const pool = getPool();

        // Validate: if not emergency, either national_id or passport must be provided
        if (!is_emergency && !national_id && !passport) {
            throw new Error('Either national_id or passport is required for non-emergency cases');
        }

        const [result] = await pool.query(
            'UPDATE patients SET national_id = ?, passport = ?, name = ?, age = ?, phone_number = ?, department = ?, status = ?, is_emergency = ?, referred_from = ?, referring_doctor = ? WHERE id = ?',
            [national_id || null, passport || null, name, age, phone_number, department, status, is_emergency || false, referred_from, referring_doctor, id]
        );
        return result.affectedRows > 0 ? { id, ...patientData } : null;
    }

    static async delete(id) {
        const pool = getPool();
        const [result] = await pool.query('DELETE FROM patients WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }

    static async search(query) {
        const pool = getPool();
        const searchPattern = `%${query}%`;
        const [rows] = await pool.query(
            'SELECT * FROM patients WHERE name LIKE ? OR department LIKE ? OR national_id LIKE ? OR passport LIKE ? OR phone_number LIKE ? OR referred_from LIKE ? OR referring_doctor LIKE ?',
            [searchPattern, searchPattern, searchPattern, searchPattern, searchPattern, searchPattern, searchPattern]
        );
        return rows;
    }
}

module.exports = Patient;
