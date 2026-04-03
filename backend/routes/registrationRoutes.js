const express = require('express');
const router = express.Router();
const { registerForSession, getMySessions, getDashboardStats } = require('../controllers/registrationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/register', protect, authorize('attendee'), registerForSession);
router.get('/my-sessions', protect, authorize('attendee'), getMySessions);
router.get('/stats', protect, authorize('admin', 'speaker'), getDashboardStats);

module.exports = router;
