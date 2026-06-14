const express = require('express');
const {
    getAllHospitals,
    getNearbyHospitals,
    getHospitalById,
    createHospital,
    updateHospital,
    deleteHospital
} = require('../controllers/hospitalController');
const { protect, restrictTo } = require('../middleware/auth');
const { validateHospital, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// Public routes
router.get('/', getAllHospitals);
router.get('/nearby', getNearbyHospitals);
router.get('/:id', getHospitalById);

// Admin routes
router.post('/', protect, restrictTo('admin'), validateHospital, handleValidationErrors, createHospital);
router.put('/:id', protect, restrictTo('admin'), validateHospital, handleValidationErrors, updateHospital);
router.delete('/:id', protect, restrictTo('admin'), deleteHospital);

module.exports = router;
