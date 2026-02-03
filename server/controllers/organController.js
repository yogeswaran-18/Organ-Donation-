const Organ = require('../models/Organ');

// @desc    Add an organ for donation
// @route   POST /api/organs
// @access  Private (Donor)
const addOrgan = async (req, res) => {
    const { organType, bloodGroup } = req.body;

    try {
        // Check if user already pledged this organ
        const existingOrgan = await Organ.findOne({
            donor: req.user._id,
            organType,
            status: 'available'
        });

        if (existingOrgan) {
            return res.status(200).json(existingOrgan); // Already pledged
        }

        const organ = await Organ.create({
            donor: req.user._id,
            organType,
            bloodGroup,
        });

        res.status(201).json(organ);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// @desc    Get all available organs
// @route   GET /api/organs
// @access  Public
const getOrgans = async (req, res) => {
    try {
        const organs = await Organ.find({ status: 'available' }).populate('donor', 'name bloodGroup');
        res.json(organs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete organ listing
// @route   DELETE /api/organs/:id
// @access  Private (Donor/Admin)
const deleteOrgan = async (req, res) => {
    try {
        const organ = await Organ.findById(req.params.id);

        if (organ) {
            if (organ.donor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
                return res.status(401).json({ message: 'Not authorized' });
            }

            await organ.deleteOne();
            res.json({ message: 'Organ listing removed' });
        } else {
            res.status(404).json({ message: 'Organ not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { addOrgan, getOrgans, deleteOrgan };
