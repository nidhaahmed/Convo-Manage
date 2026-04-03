const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    speaker: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Speaker',
        required: [true, 'Please assign a speaker']
    },
    startTime: {
        type: Date,
        required: [true, 'Please add a start time']
    },
    endTime: {
        type: Date,
        required: [true, 'Please add an end time']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Session', sessionSchema);
