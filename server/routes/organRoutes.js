const express = require('express');
const router = express.Router();
const { addOrgan, getOrgans, deleteOrgan } = require('../controllers/organController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .post(protect, addOrgan)
    .get(getOrgans); // Optionally protect get if needed

router.route('/:id')
    .delete(protect, deleteOrgan);

module.exports = router;
