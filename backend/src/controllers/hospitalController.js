const Hospital = require('../models/Hospital');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const { validationResult } = require('express-validator');

// Get all hospitals with filters
exports.getAllHospitals = catchAsync(async (req, res, next) => {
    const { category, search, emergency, limit = 20, page = 1 } = req.query;
    
    const hospitals = await Hospital.getAll({
        category,
        search,
        emergency,
        limit: parseInt(limit),
        page: parseInt(page)
    });
    
    const total = await Hospital.getCount();
    
    res.json({
        success: true,
        hospitals,
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            pages: Math.ceil(total / limit)
        }
    });
});

// Get nearby hospitals
exports.getNearbyHospitals = catchAsync(async (req, res, next) => {
    const { lat, lng, radius = 10 } = req.query;
    
    if (!lat || !lng) {
        return next(new AppError('Latitude and longitude are required', 400));
    }
    
    const hospitals = await Hospital.getNearby(parseFloat(lat), parseFloat(lng), parseInt(radius));
    
    res.json({
        success: true,
        hospitals,
        center: { lat: parseFloat(lat), lng: parseFloat(lng) },
        radius: parseInt(radius)
    });
});

// Get hospital by ID
exports.getHospitalById = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    
    const hospital = await Hospital.getById(id);
    
    if (!hospital) {
        return next(new AppError('Hospital not found', 404));
    }
    
    const { pool } = require('../config/database');
    
    // Get hospital images
    const [images] = await pool.execute(
        'SELECT * FROM hospital_images WHERE hospital_id = ?',
        [id]
    );
    
    // Get reviews
    const [reviews] = await pool.execute(
        `SELECT r.*, u.username, u.full_name, u.profile_image
         FROM reviews r
         JOIN users u ON r.user_id = u.id
         WHERE r.hospital_id = ? AND r.is_approved = TRUE
         ORDER BY r.created_at DESC
         LIMIT 10`,
        [id]
    );
    
    res.json({
        success: true,
        hospital,
        images,
        reviews
    });
});

// Create hospital (Admin only)
exports.createHospital = catchAsync(async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }
    
    const hospitalId = await Hospital.create(req.body, req.user.id);
    
    res.status(201).json({
        success: true,
        message: 'Hospital created successfully',
        hospitalId
    });
});

// Update hospital (Admin only)
exports.updateHospital = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    
    const hospital = await Hospital.getById(id);
    if (!hospital) {
        return next(new AppError('Hospital not found', 404));
    }
    
    const updated = await Hospital.update(id, req.body);
    
    if (!updated) {
        return next(new AppError('Failed to update hospital', 400));
    }
    
    res.json({
        success: true,
        message: 'Hospital updated successfully'
    });
});

// Delete hospital (Admin only)
exports.deleteHospital = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    
    const hospital = await Hospital.getById(id);
    if (!hospital) {
        return next(new AppError('Hospital not found', 404));
    }
    
    const deleted = await Hospital.delete(id);
    
    if (!deleted) {
        return next(new AppError('Failed to delete hospital', 400));
    }
    
    res.json({
        success: true,
        message: 'Hospital deleted successfully'
    });
});
