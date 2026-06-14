const { pool } = require('../config/database');

class Review {
    // Get hospital reviews
    static async getByHospital(hospitalId, limit = 10) {
        const [rows] = await pool.execute(
            `SELECT r.*, u.username, u.full_name, u.profile_image
             FROM reviews r
             JOIN users u ON r.user_id = u.id
             WHERE r.hospital_id = ? AND r.is_approved = TRUE
             ORDER BY r.created_at DESC
             LIMIT ?`,
            [hospitalId, limit]
        );
        return rows;
    }

    // Create review
    static async create(reviewData) {
        const { user_id, hospital_id, rating, comment } = reviewData;
        const [result] = await pool.execute(
            'INSERT INTO reviews (user_id, hospital_id, rating, comment) VALUES (?, ?, ?, ?)',
            [user_id, hospital_id, rating, comment]
        );
        return result.insertId;
    }

    // Check if user already reviewed
    static async userHasReviewed(userId, hospitalId) {
        const [rows] = await pool.execute(
            'SELECT id FROM reviews WHERE user_id = ? AND hospital_id = ?',
            [userId, hospitalId]
        );
        return rows.length > 0;
    }

    // Get user reviews
    static async getUserReviews(userId) {
        const [rows] = await pool.execute(
            `SELECT r.*, h.name as hospital_name, h.image_url
             FROM reviews r
             JOIN hospitals h ON r.hospital_id = h.id
             WHERE r.user_id = ?
             ORDER BY r.created_at DESC`,
            [userId]
        );
        return rows;
    }

    // Get all reviews (admin)
    static async getAllReviews(limit = 50, page = 1, filters = {}) {
        const offset = (page - 1) * limit;
        let query = `SELECT r.*, u.username, u.full_name, u.profile_image, h.name as hospital_name
                     FROM reviews r
                     JOIN users u ON r.user_id = u.id
                     JOIN hospitals h ON r.hospital_id = h.id
                     WHERE 1=1`;
        const params = [];

        // Apply filters
        if (filters.status === 'pending') {
            query += ' AND r.is_approved = FALSE';
        } else if (filters.status === 'approved') {
            query += ' AND r.is_approved = TRUE';
        }

        if (filters.rating) {
            query += ' AND r.rating = ?';
            params.push(filters.rating);
        }

        if (filters.hospital_id) {
            query += ' AND r.hospital_id = ?';
            params.push(filters.hospital_id);
        }

        query += ' ORDER BY r.created_at DESC LIMIT ? OFFSET ?';
        params.push(limit, offset);

        const [rows] = await pool.execute(query, params);
        return rows;
    }

    // Get count of reviews (for pagination)
    static async getReviewCount(filters = {}) {
        let query = 'SELECT COUNT(*) as count FROM reviews WHERE 1=1';
        const params = [];

        if (filters.status === 'pending') {
            query += ' AND is_approved = FALSE';
        } else if (filters.status === 'approved') {
            query += ' AND is_approved = TRUE';
        }

        if (filters.rating) {
            query += ' AND rating = ?';
            params.push(filters.rating);
        }

        if (filters.hospital_id) {
            query += ' AND hospital_id = ?';
            params.push(filters.hospital_id);
        }

        const [rows] = await pool.execute(query, params);
        return rows[0].count;
    }

    // Approve review (admin)
    static async approveReview(reviewId) {
        const [result] = await pool.execute(
            'UPDATE reviews SET is_approved = TRUE WHERE id = ?',
            [reviewId]
        );
        return result.affectedRows > 0;
    }

    // Reject/Delete review (admin)
    static async deleteReview(reviewId) {
        const [result] = await pool.execute(
            'DELETE FROM reviews WHERE id = ?',
            [reviewId]
        );
        return result.affectedRows > 0;
    }

    // Get review by ID
    static async getById(reviewId) {
        const [rows] = await pool.execute(
            `SELECT r.*, u.username, u.full_name, h.name as hospital_name
             FROM reviews r
             JOIN users u ON r.user_id = u.id
             JOIN hospitals h ON r.hospital_id = h.id
             WHERE r.id = ?`,
            [reviewId]
        );
        return rows[0];
    }
}

module.exports = Review;
