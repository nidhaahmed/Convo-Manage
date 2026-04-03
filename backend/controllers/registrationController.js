const Registration = require('../models/Registration');
const Session = require('../models/Session');
const Speaker = require('../models/Speaker');
const User = require('../models/User');

// @desc    Register for a session
// @route   POST /api/register
// @access  Attendee
const registerForSession = async (req, res) => {
    try {
        const { sessionId } = req.body;

        const session = await Session.findById(sessionId);

        if (!session) {
            res.status(404);
            throw new Error('Session not found');
        }

        const registrationExists = await Registration.findOne({
            user: req.user._id,
            session: sessionId
        });

        if (registrationExists) {
            res.status(400);
            throw new Error('Already registered for this session');
        }

        const registration = await Registration.create({
            user: req.user._id,
            session: sessionId
        });

        res.status(201).json(registration);
    } catch (error) {
        res.status(res.statusCode || 500).json({ message: error.message });
    }
};

// @desc    Get user's registered sessions
// @route   GET /api/my-sessions
// @access  Attendee
const getMySessions = async (req, res) => {
    try {
        const registrations = await Registration.find({ user: req.user._id }).populate({
            path: 'session',
            populate: {
                path: 'speaker',
                select: 'name topics'
            }
        });
        res.json(registrations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @route   GET /api/dashboard/stats
// @access  Admin
const getDashboardStats = async (req, res) => {
    try {
        const totalAttendees = await User.countDocuments({ role: 'attendee' });
        const totalSessions = await Session.countDocuments({});
        const totalSpeakers = await Speaker.countDocuments({});

        res.json({
            totalAttendees,
            totalSessions,
            totalSpeakers
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerForSession, getMySessions, getDashboardStats };
