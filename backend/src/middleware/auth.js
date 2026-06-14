const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');

exports.protect = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return next(new AppError('Please log in to access this resource', 401));
    }
    
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return next(new AppError('Invalid or expired token', 401));
    }
};

exports.restrictTo = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.userType)) {
        return next(new AppError('You do not have permission to perform this action', 403));
    }
    next();
};
