const { pool } = require('../config/database');

class Hospital {
    // Get all hospitals with filters
    static async getAll(filters = {}) {
        const { category, search, emergency, limit = 20, page = 1 } = filters;
        const offset = (page - 1) * limit;
        
        let query = `
            SELECT h.*, c.name as category_name, 
                   (SELECT image_url FROM hospital_images WHERE hospital_id = h.id AND is_primary = TRUE LIMIT 1) as primary_image
            FROM hospitals h
            LEFT JOIN categories c ON h.category_id = c.id
            WHERE h.is_active = TRUE
        `;
        const params = [];
        
        if (category) {
            query += ' AND h.category_id = ?';
            params.push(category);
        }
        
        if (search) {
            query += ' AND (h.name LIKE ? OR h.address LIKE ?)';
            params.push(`%${search}%`, `%${search}%`);
        }
        
        if (emergency === 'true') {
            query += ' AND h.emergency_available = TRUE';
        }
        
        query += ' ORDER BY h.rating DESC LIMIT ? OFFSET ?';
        params.push(limit, offset);
        
        const [hospitals] = await pool.execute(query, params);
        return hospitals;
    }

    // Get nearby hospitals using haversine formula
    static async getNearby(lat, lng, radius = 10) {
        const query = `
            SELECT h.*, c.name as category_name,
                   (6371 * acos(
                       cos(radians(?)) * cos(radians(latitude)) * 
                       cos(radians(longitude) - radians(?)) + 
                       sin(radians(?)) * sin(radians(latitude))
                   )) AS distance_km,
                   (SELECT image_url FROM hospital_images WHERE hospital_id = h.id AND is_primary = TRUE LIMIT 1) as primary_image
            FROM hospitals h
            LEFT JOIN categories c ON h.category_id = c.id
            WHERE h.is_active = TRUE
            HAVING distance_km <= ?
            ORDER BY distance_km ASC
            LIMIT 20
        `;
        
        const [hospitals] = await pool.execute(query, [lat, lng, lat, radius]);
        return hospitals;
    }

    // Get hospital by ID
    static async getById(id) {
        const [hospitals] = await pool.execute(
            `SELECT h.*, c.name as category_name, c.description as category_description
             FROM hospitals h
             LEFT JOIN categories c ON h.category_id = c.id
             WHERE h.id = ? AND h.is_active = TRUE`,
            [id]
        );
        return hospitals[0];
    }

    // Create hospital
    static async create(hospitalData, userId) {
        const {
            name, description, address, latitude, longitude, phone, email,
            website, category_id, emergency_available, emergency_phone,
            opening_time, closing_time, is_24_hours, image_url
        } = hospitalData;
        
        const [result] = await pool.execute(
            `INSERT INTO hospitals (name, description, address, latitude, longitude, phone, email,
             website, category_id, emergency_available, emergency_phone, opening_time,
             closing_time, is_24_hours, image_url, created_by)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [name, description, address, latitude, longitude, phone, email, website,
             category_id, emergency_available, emergency_phone, opening_time,
             closing_time, is_24_hours, image_url, userId]
        );
        return result.insertId;
    }

    // Update hospital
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
            `UPDATE hospitals SET ${fields.join(', ')} WHERE id = ?`,
            values
        );
        return result.affectedRows > 0;
    }

    // Delete hospital (soft delete)
    static async delete(id) {
        const [result] = await pool.execute(
            'UPDATE hospitals SET is_active = FALSE WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }

    // Get total count
    static async getCount() {
        const [result] = await pool.execute(
            'SELECT COUNT(*) as total FROM hospitals WHERE is_active = TRUE'
        );
        return result[0].total;
    }
}

module.exports = Hospital;
