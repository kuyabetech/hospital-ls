const { pool } = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    // Create new user
    static async create(userData) {
        const { username, email, password, full_name, phone } = userData;
        const password_hash = await bcrypt.hash(password, 10);
        
        const [result] = await pool.execute(
            'INSERT INTO users (username, email, password_hash, full_name, phone) VALUES (?, ?, ?, ?, ?)',
            [username, email, password_hash, full_name, phone]
        );
        return result.insertId;
    }

    // Find user by email
    static async findByEmail(email) {
        const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    // Find user by ID
    static async findById(id) {
        const [rows] = await pool.execute(
            'SELECT id, username, email, full_name, phone, profile_image, user_type, is_active, created_at, last_login FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    // Update user
    static async update(id, updateData) {
        const fields = [];
        const values = [];
        
        Object.keys(updateData).forEach(key => {
            if (updateData[key] !== undefined) {
                fields.push(`${key} = ?`);
                values.push(updateData[key]);
            }
        });
        
        if (fields.length === 0) return false;
        
        values.push(id);
        const [result] = await pool.execute(
            `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
            values
        );
        return result.affectedRows > 0;
    }

    // Update last login
    static async updateLastLogin(id) {
        await pool.execute('UPDATE users SET last_login = NOW() WHERE id = ?', [id]);
    }

    // Verify password
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }

    // Get all users (admin)
    static async getAllUsers(limit = 50, page = 1) {
        const offset = (page - 1) * limit;
        const [rows] = await pool.execute(
            'SELECT id, username, email, full_name, phone, user_type, is_active, created_at FROM users LIMIT ? OFFSET ?',
            [limit, offset]
        );
        return rows;
    }

    // Delete user by ID
    static async delete(id) {
        const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = User;
