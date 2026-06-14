const Review = require('../models/Review');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');
const { validationResult } = require('express-validator');

// Get hospital reviews
exports.getHospitalReviews = catchAsync(async (req, res, next) => {
    const { hospitalId } = req.params;
    const { limit = 10 } = req.query;
    
    const reviews = await Review.getByHospital(hospitalId, parseInt(limit));
    
    res.json({
        success: true,
        reviews
    });
});

// Add review
exports.addReview = catchAsync(async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }

    const { hospital_id, rating, comment } = req.body;
    
    // Check if user already reviewed this hospital
    const hasReviewed = await Review.userHasReviewed(req.user.id, hospital_id);
    if (hasReviewed) {
        return next(new AppError('You have already reviewed this hospital', 400));
    }
    
    const reviewId = await Review.create({
        user_id: req.user.id,
        hospital_id,
        rating,
        comment
    });
    
    res.status(201).json({
        success: true,
        message: 'Review added successfully',
        reviewId
    });
});

// Get user reviews
exports.getUserReviews = catchAsync(async (req, res, next) => {
    const reviews = await Review.getUserReviews(req.user.id);
    
    res.json({
        success: true,
        reviews
    });
});
