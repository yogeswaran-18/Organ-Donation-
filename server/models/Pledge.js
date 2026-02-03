const mongoose = require('mongoose');

const pledgeSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    donorType: {
        type: String,
        enum: ['Living', 'Deceased'],
        required: true,
    },
    organsPledged: [{
        type: String,
        required: true,
    }],
    consented: {
        type: Boolean,
        default: false,
        required: true,
    },
    witnessName: {
        type: String,
        required: true,
    },
    witnessContact: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Pledge', pledgeSchema);
