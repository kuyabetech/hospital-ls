const { pool } = require('../config/database');

class Category {
    // Get all categories
    static async getAll() {
        const [rows] = await pool.execute(
            'SELECT * FROM categories WHERE is_active = TRUE ORDER BY name ASC'
        );
        return rows;
    }

    // Get category by ID
    static async getById(id) {
        const [rows] = await pool.execute(
            'SELECT * FROM categories WHERE id = ? AND is_active = TRUE',
            [id]
        );
        return rows[0];
    }

    // Create category
    static async create(categoryData) {
        const { name, description, icon_class } = categoryData;
        const [result] = await pool.execute(
            'INSERT INTO categories (name, description, icon_class) VALUES (?, ?, ?)',
            [name, description, icon_class]
        );
        return result.insertId;
    }
}

module.exports = Category;
