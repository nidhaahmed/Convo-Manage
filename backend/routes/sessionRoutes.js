const express = require('express');
const router = express.Router();
const { getSessions, createSession, updateSession } = require('../controllers/sessionController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getSessions);
router.post('/', protect, authorize('admin'), createSession);
router.put('/:id', protect, authorize('admin'), updateSession);

module.exports = router;
