const Pledge = require('../models/Pledge');
const Notification = require('../models/Notification');

// @desc    Create a new pledge
// @route   POST /api/pledges
// @access  Private
const createPledge = async (req, res) => {
    const { donorType, organsPledged, consented, witnessName, witnessContact } = req.body;

    try {
        const pledge = await Pledge.findOneAndUpdate(
            { user: req.user._id },
            {
                donorType,
                organsPledged,
                consented,
                witnessName,
                witnessContact,
            },
            { new: true, upsert: true }
        );

        // Create notification for the user
        await Notification.create({
            user: req.user._id,
            message: 'You have successfully pledged your organs! Thank you for your contribution.',
            type: 'Success'
        });

        res.status(201).json(pledge);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Get user's pledge
// @route   GET /api/pledges/my
// @access  Private
const getMyPledge = async (req, res) => {
    try {
        const pledge = await Pledge.findOne({ user: req.user._id });
        if (pledge) {
            res.json(pledge);
        } else {
            res.status(404).json({ message: 'No pledge found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Search for available organs
// @route   GET /api/pledges/search
// @access  Public
const searchPledges = async (req, res) => {
    const { bloodGroup, organType } = req.query;

    try {
        let query = {};

        // If organType is provided, filter by it
        if (organType) {
            query.organsPledged = organType;
        }

        // Find pledges and populate user to check blood group
        const pledges = await Pledge.find(query).populate('user', 'name bloodGroup');

        // Map to a cleaner format and filter by bloodGroup if provided
        // Using a Map to ensure unique donor + organ combination
        const resultsMap = new Map();

        pledges.forEach(pledge => {
            if (!pledge.user || !pledge.consented) return;

            const matchesBloodGroup = bloodGroup ? pledge.user.bloodGroup === bloodGroup : true;
            if (!matchesBloodGroup) return;

            pledge.organsPledged.forEach(organ => {
                if (organType && organ !== organType) return;

                const key = `${pledge.user._id}-${organ}`;
                if (!resultsMap.has(key)) {
                    resultsMap.set(key, {
                        donorId: pledge.user._id,
                        organ,
                        bloodGroup: pledge.user.bloodGroup,
                        donorName: pledge.user.name,
                        status: 'available'
                    });
                }
            });
        });

        res.json(Array.from(resultsMap.values()));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Get all pledges
// @route   GET /api/pledges
// @access  Private (Admin)
const getAllPledges = async (req, res) => {
    try {
        const pledges = await Pledge.find().populate('user', 'name email bloodGroup');
        res.json(pledges);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createPledge, getMyPledge, searchPledges, getAllPledges };

