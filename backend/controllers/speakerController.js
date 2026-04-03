const Speaker = require('../models/Speaker');
const User = require('../models/User');

// @desc    Get all speakers
// @route   GET /api/speakers
// @access  Public
const getSpeakers = async (req, res) => {
    try {
        const speakers = await Speaker.find({}).populate('userId', 'name email');
        res.json(speakers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a speaker profile
// @route   POST /api/speakers
// @access  Admin
const createSpeaker = async (req, res) => {
    try {
        const { userId, name, bio, topics } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            res.status(404);
            throw new Error('User not found');
        }

        const speakerExists = await Speaker.findOne({ userId });

        if (speakerExists) {
            res.status(400);
            throw new Error('Speaker profile already exists for this user');
        }

        const speaker = await Speaker.create({
            userId,
            name,
            bio,
            topics
        });

        res.status(201).json(speaker);
    } catch (error) {
        res.status(res.statusCode || 500).json({ message: error.message });
    }
};

// @desc    Update speaker profile
// @route   PUT /api/speakers/:id
// @access  Admin/Speaker
const updateSpeaker = async (req, res) => {
    try {
        const speaker = await Speaker.findById(req.params.id);

        if (!speaker) {
            res.status(404);
            throw new Error('Speaker not found');
        }

        // Only admin or the speaker themselves can update
        if (req.user.role !== 'admin' && speaker.userId.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error('Not authorized to update this profile');
        }

        speaker.name = req.body.name || speaker.name;
        speaker.bio = req.body.bio || speaker.bio;
        speaker.topics = req.body.topics || speaker.topics;

        const updatedSpeaker = await speaker.save();
        res.json(updatedSpeaker);
    } catch (error) {
        res.status(res.statusCode || 500).json({ message: error.message });
    }
};

module.exports = { getSpeakers, createSpeaker, updateSpeaker };
