const Session = require('../models/Session');

// @desc    Get all sessions
// @route   GET /api/sessions
// @access  Public
const getSessions = async (req, res) => {
    try {
        const sessions = await Session.find({}).populate('speaker', 'name topics');
        res.json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a session
// @route   POST /api/sessions
// @access  Admin
const createSession = async (req, res) => {
    try {
        const { title, description, speaker, startTime, endTime } = req.body;

        const start = new Date(startTime);
        const end = new Date(endTime);

        if (start >= end) {
            res.status(400);
            throw new Error('End time must be after start time');
        }

        // Prevent time conflicts
        const conflictingSession = await Session.findOne({
            $or: [
                {
                    startTime: { $lt: end },
                    endTime: { $gt: start }
                }
            ]
        });

        if (conflictingSession) {
            res.status(400);
            throw new Error('Scheduling conflict! Another session overlaps this time slot.');
        }

        const session = await Session.create({
            title,
            description,
            speaker,
            startTime,
            endTime
        });

        res.status(201).json(session);
    } catch (error) {
        res.status(res.statusCode || 500).json({ message: error.message });
    }
};

// @desc    Update session
// @route   PUT /api/sessions/:id
// @access  Admin
const updateSession = async (req, res) => {
    try {
        const session = await Session.findById(req.params.id);

        if (!session) {
            res.status(404);
            throw new Error('Session not found');
        }

        const { startTime, endTime } = req.body;

        if (startTime && endTime) {
            const start = new Date(startTime);
            const end = new Date(endTime);

            if (start >= end) {
                res.status(400);
                throw new Error('End time must be after start time');
            }

            const conflictingSession = await Session.findOne({
                _id: { $ne: session._id },
                $or: [
                    {
                        startTime: { $lt: end },
                        endTime: { $gt: start }
                    }
                ]
            });

            if (conflictingSession) {
                res.status(400);
                throw new Error('Scheduling conflict!');
            }
        }

        session.title = req.body.title || session.title;
        session.description = req.body.description || session.description;
        session.speaker = req.body.speaker || session.speaker;
        session.startTime = req.body.startTime || session.startTime;
        session.endTime = req.body.endTime || session.endTime;

        const updatedSession = await session.save();
        res.json(updatedSession);
    } catch (error) {
        res.status(res.statusCode || 500).json({ message: error.message });
    }
};

module.exports = { getSessions, createSession, updateSession };
