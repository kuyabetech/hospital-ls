const User = require('../models/User');
const Review = require('../models/Review');
const catchAsync = require('../utils/catchAsync');

// Get all users (Super Admin only)
exports.getAllUsers = catchAsync(async (req, res, next) => {
    const { limit = 50, page = 1 } = req.query;
    
    const users = await User.getAllUsers(parseInt(limit), parseInt(page));
    
    res.json({
        success: true,
        users
    });
});

// Deactivate user (Super Admin only)
exports.deactivateUser = catchAsync(async (req, res, next) => {
    const { userId } = req.params;
    
    const updated = await User.update(userId, { is_active: false });
    
    if (!updated) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    res.json({
        success: true,
        message: 'User deactivated successfully'
    });
});

// Activate user (Super Admin only)
exports.activateUser = catchAsync(async (req, res, next) => {
    const { userId } = req.params;
    
    const updated = await User.update(userId, { is_active: true });
    
    if (!updated) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    res.json({
        success: true,
        message: 'User activated successfully'
    });
});

// Delete user (Super Admin only)
exports.deleteUser = catchAsync(async (req, res, next) => {
    const { userId } = req.params;
    
    const user = await User.findById(userId);
    
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    
    // Prevent deleting the last admin user
    if (user.user_type === 'admin') {
        const [rows] = await require('../config/database').pool.execute(
            'SELECT COUNT(*) as count FROM users WHERE user_type = ? AND id != ?',
            ['admin', userId]
        );
        
        if (rows[0].count === 0) {
            return res.status(400).json({
                success: false,
                message: 'Cannot delete the last admin user'
            });
        }
    }
    
    const deleted = await User.delete(userId);
    
    if (!deleted) {
        return res.status(400).json({
            success: false,
            message: 'Failed to delete user'
        });
    }
    
    res.json({
        success: true,
        message: 'User deleted successfully'
    });
});

// Get all reviews (admin)
exports.getAllReviews = catchAsync(async (req, res, next) => {
    const { limit = 50, page = 1, status, rating, hospital_id } = req.query;
    
    const filters = {};
    if (status) filters.status = status;
    if (rating) filters.rating = parseInt(rating);
    if (hospital_id) filters.hospital_id = parseInt(hospital_id);
    
    const reviews = await Review.getAllReviews(parseInt(limit), parseInt(page), filters);
    const total = await Review.getReviewCount(filters);
    
    res.json({
        success: true,
        reviews,
        pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(total / parseInt(limit))
        }
    });
});

// Get pending reviews (admin)
exports.getPendingReviews = catchAsync(async (req, res, next) => {
    const { limit = 50, page = 1 } = req.query;
    
    const reviews = await Review.getAllReviews(parseInt(limit), parseInt(page), { status: 'pending' });
    const total = await Review.getReviewCount({ status: 'pending' });
    
    res.json({
        success: true,
        reviews,
        pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(total / parseInt(limit))
        }
    });
});

// Approve review (admin)
exports.approveReview = catchAsync(async (req, res, next) => {
    const { reviewId } = req.params;
    
    const review = await Review.getById(reviewId);
    
    if (!review) {
        return res.status(404).json({
            success: false,
            message: 'Review not found'
        });
    }
    
    if (review.is_approved) {
        return res.status(400).json({
            success: false,
            message: 'Review is already approved'
        });
    }
    
    const approved = await Review.approveReview(reviewId);
    
    if (!approved) {
        return res.status(400).json({
            success: false,
            message: 'Failed to approve review'
        });
    }
    
    res.json({
        success: true,
        message: 'Review approved successfully'
    });
});

// Reject review (admin)
exports.rejectReview = catchAsync(async (req, res, next) => {
    const { reviewId } = req.params;
    
    const review = await Review.getById(reviewId);
    
    if (!review) {
        return res.status(404).json({
            success: false,
            message: 'Review not found'
        });
    }
    
    const deleted = await Review.deleteReview(reviewId);
    
    if (!deleted) {
        return res.status(400).json({
            success: false,
            message: 'Failed to reject review'
        });
    }
    
    res.json({
        success: true,
        message: 'Review rejected successfully'
    });
});
