// Global error handling middleware
const errorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.message = err.message || 'Internal Server Error';

    // Wrong MongoDB ID error
    if (err.name === 'CastError') {
        const message = `Invalid ${err.path}: ${err.value}`;
        err.statusCode = 400;
        err.message = message;
    }

    // Duplicate key error
    if (err.code === 11000) {
        const message = `Duplicate field value entered`;
        err.statusCode = 400;
        err.message = message;
    }

    // JWT error
    if (err.name === 'JsonWebTokenError') {
        const message = `Invalid token`;
        err.statusCode = 401;
        err.message = message;
    }

    // JWT Expire error
    if (err.name === 'TokenExpiredError') {
        const message = `Token has expired`;
        err.statusCode = 401;
        err.message = message;
    }

    res.status(err.statusCode).json({
        success: false,
        message: err.message,
        statusCode: err.statusCode,
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

module.exports = errorHandler;
