const express = require('express');
const router = express.Router();
const { getSpeakers, createSpeaker, updateSpeaker } = require('../controllers/speakerController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getSpeakers);
router.post('/', protect, authorize('admin'), createSpeaker);
router.put('/:id', protect, authorize('admin', 'speaker'), updateSpeaker);

module.exports = router;
