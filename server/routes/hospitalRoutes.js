const express = require('express');
const router = express.Router();
const { getHospitals, addHospital, deleteHospital, updateHospital } = require('../controllers/hospitalController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getHospitals).post(protect, admin, addHospital);
router.route('/:id')
    .delete(protect, admin, deleteHospital)
    .put(protect, admin, updateHospital);

module.exports = router;
