const express = require('express');
const { 
    getAllUsers, 
    deactivateUser, 
    activateUser, 
    deleteUser,
    getAllReviews,
    getPendingReviews,
    approveReview,
    rejectReview
} = require('../controllers/adminController');
const { protect, restrictTo } = require('../middleware/auth');

const router = express.Router();

// All admin routes require authentication and super_admin role
router.use(protect, restrictTo('admin'));

// User management routes
router.get('/users', getAllUsers);
router.put('/users/:userId/deactivate', deactivateUser);
router.put('/users/:userId/activate', activateUser);
router.delete('/users/:userId', deleteUser);

// Review management routes
router.get('/reviews', getAllReviews);
router.get('/reviews/pending', getPendingReviews);
router.put('/reviews/:reviewId/approve', approveReview);
router.put('/reviews/:reviewId/reject', rejectReview);

module.exports = router;
