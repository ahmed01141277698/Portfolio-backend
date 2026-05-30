const express = require('express');
const { trackVisit, getDashboard } = require('../controllers/analytics.controller');
const { protect } = require('../middleware/auth.middleware');

const router = express.Router();

router.post('/track', trackVisit);
router.get('/dashboard', protect, getDashboard);

module.exports = router;
