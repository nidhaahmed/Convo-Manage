const mongoose = require('mongoose');

const speakerSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: [true, 'Please add a name']
    },
    bio: {
        type: String,
        required: [true, 'Please add a bio']
    },
    topics: {
        type: [String],
        required: [true, 'Please add topics']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Speaker', speakerSchema);
