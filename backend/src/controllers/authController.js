const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const AppError = require('../utils/AppError');
const catchAsync = require('../utils/catchAsync');

// Generate JWT Token
const generateToken = (userId, userType) => {
    return jwt.sign(
        { id: userId, userType },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
    );
};

// Register new user
exports.register = catchAsync(async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }

    const { username, email, password, full_name, phone } = req.body;

    // Check if user exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
        return next(new AppError('Email already registered', 400));
    }

    // Create user
    const userId = await User.create({ username, email, password, full_name, phone });
    
    // Generate token
    const token = generateToken(userId, 'user');

    res.status(201).json({
        success: true,
        token,
        user: {
            id: userId,
            username,
            email,
            full_name,
            phone
        }
    });
});

// Login user
exports.login = catchAsync(async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return next(new AppError(errors.array()[0].msg, 400));
    }

    const { email, password } = req.body;

    // Find user
    const user = await User.findByEmail(email);
    if (!user) {
        return next(new AppError('Invalid credentials', 401));
    }

    // Check if user is active
    if (!user.is_active) {
        return next(new AppError('Account is deactivated', 401));
    }

    // Verify password
    const isValidPassword = await User.verifyPassword(password, user.password_hash);
    if (!isValidPassword) {
        return next(new AppError('Invalid credentials', 401));
    }

    // Update last login
    await User.updateLastLogin(user.id);

    // Generate token
    const token = generateToken(user.id, user.user_type);

    res.json({
        success: true,
        token,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            full_name: user.full_name,
            phone: user.phone,
            user_type: user.user_type,
            profile_image: user.profile_image
        }
    });
});

// Get current user profile
exports.getMe = catchAsync(async (req, res, next) => {
    const user = await User.findById(req.user.id);
    if (!user) {
        return next(new AppError('User not found', 404));
    }
    
    res.json({
        success: true,
        user
    });
});

// Update user profile
exports.updateProfile = catchAsync(async (req, res, next) => {
    const { full_name, phone, profile_image } = req.body;
    
    const updated = await User.update(req.user.id, { full_name, phone, profile_image });
    
    if (!updated) {
        return next(new AppError('Failed to update profile', 400));
    }
    
    const user = await User.findById(req.user.id);
    
    res.json({
        success: true,
        user
    });
});
