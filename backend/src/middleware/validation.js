const { body, validationResult } = require('express-validator');
const AppError = require('../utils/AppError');

// Validation middleware
exports.validateRegister = [
    body('username')
        .trim()
        .isLength({ min: 3, max: 50 })
        .withMessage('Username must be between 3 and 50 characters'),
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email address'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password must be at least 6 characters long'),
    body('full_name')
        .trim()
        .notEmpty()
        .withMessage('Full name is required'),
    body('phone')
        .optional()
        .isMobilePhone()
        .withMessage('Please provide a valid phone number')
];

exports.validateLogin = [
    body('email')
        .isEmail()
        .withMessage('Please provide a valid email address'),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

exports.validateHospital = [
    body('name')
        .trim()
        .isLength({ min: 3 })
        .withMessage('Hospital name is required'),
    body('address')
        .trim()
        .notEmpty()
        .withMessage('Address is required'),
    body('latitude')
        .isFloat({ min: -90, max: 90 })
        .withMessage('Invalid latitude'),
    body('longitude')
        .isFloat({ min: -180, max: 180 })
        .withMessage('Invalid longitude'),
    body('phone')
        .optional()
        .isMobilePhone()
        .withMessage('Invalid phone number')
];

exports.validateReview = [
    body('hospital_id')
        .isInt()
        .withMessage('Hospital ID is required'),
    body('rating')
        .isInt({ min: 1, max: 5 })
        .withMessage('Rating must be between 1 and 5'),
    body('comment')
        .optional()
        .trim()
        .isLength({ max: 1000 })
        .withMessage('Comment must be less than 1000 characters')
];

// Error handler for validation
exports.handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }
    next();
};
