const express = require('express');
const { getHospitalReviews, addReview, getUserReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');
const { validateReview, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/hospital/:hospitalId', getHospitalReviews);

// Protected routes
router.post('/', protect, validateReview, handleValidationErrors, addReview);
router.get('/user/me', protect, getUserReviews);

module.exports = router;
