const Category = require('../models/Category');
const catchAsync = require('../utils/catchAsync');

// Get all categories
exports.getAllCategories = catchAsync(async (req, res, next) => {
    const categories = await Category.getAll();
    
    res.json({
        success: true,
        categories
    });
});

// Get category by ID
exports.getCategoryById = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const category = await Category.getById(id);
    
    if (!category) {
        return res.status(404).json({
            success: false,
            message: 'Category not found'
        });
    }
    
    res.json({
        success: true,
        category
    });
});
