const mongoose = require('mongoose');

const organSchema = new mongoose.Schema({
    donor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    organType: {
        type: String,
        required: true, // e.g., Kidney, Liver, Heart
    },
    bloodGroup: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['available', 'matched', 'transplanted'],
        default: 'available',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Organ', organSchema);
