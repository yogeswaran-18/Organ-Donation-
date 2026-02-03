const express = require('express');
const router = express.Router();
const { createPledge, getMyPledge, searchPledges, getAllPledges } = require('../controllers/pledgeController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/search', searchPledges);
router.route('/')
    .post(protect, createPledge)
    .get(protect, admin, getAllPledges);

router.route('/my').get(protect, getMyPledge);

module.exports = router;
