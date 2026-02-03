const Request = require('../models/Request');

// @desc    Create a new organ request
// @route   POST /api/requests
// @access  Private (Recipient)
const createRequest = async (req, res) => {
    const { organType, bloodGroup, reason } = req.body;

    try {
        const request = await Request.create({
            recipient: req.user._id,
            organType,
            bloodGroup,
            reason,
        });

        res.status(201).json(request);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all requests
// @route   GET /api/requests
// @access  Private (Admin/Hospital)
const getRequests = async (req, res) => {
    try {
        const requests = await Request.find().populate('recipient', 'name email');
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get logged in user requests
// @route   GET /api/requests/my
// @access  Private
const getMyRequests = async (req, res) => {
    try {
        const requests = await Request.find({ recipient: req.user._id });
        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update request status
// @route   PUT /api/requests/:id
// @access  Private (Admin/Hospital)
const updateRequestStatus = async (req, res) => {
    const { status } = req.body; // approved, rejected, fulfilled

    try {
        const request = await Request.findById(req.params.id);

        if (request) {
            request.status = status;
            const updatedRequest = await request.save();
            res.json(updatedRequest);
        } else {
            res.status(404).json({ message: 'Request not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createRequest, getRequests, getMyRequests, updateRequestStatus };
