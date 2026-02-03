const Hospital = require('../models/Hospital');

// @desc    Get all hospitals/NGOs with filtering
// @route   GET /api/hospitals
// @access  Public
const getHospitals = async (req, res) => {
    const { city, state, type } = req.query;
    let query = {};

    if (city) query.city = new RegExp(city, 'i');
    if (state) query.state = new RegExp(state, 'i');
    if (type) query.type = type;

    try {
        const hospitals = await Hospital.find(query);
        res.json(hospitals);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a hospital (Admin only)
// @route   POST /api/hospitals
// @access  Private (Admin)
const addHospital = async (req, res) => {
    try {
        const hospital = await Hospital.create(req.body);
        res.status(201).json(hospital);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a hospital
// @route   DELETE /api/hospitals/:id
// @access  Private
const deleteHospital = async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.params.id);

        if (hospital) {
            await Hospital.deleteOne({ _id: req.params.id });
            res.json({ message: 'Hospital removed' });
        } else {
            res.status(404).json({ message: 'Hospital not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a hospital
// @route   PUT /api/hospitals/:id
// @access  Private
const updateHospital = async (req, res) => {
    try {
        const hospital = await Hospital.findById(req.params.id);

        if (hospital) {
            hospital.name = req.body.name || hospital.name;
            hospital.type = req.body.type || hospital.type;
            hospital.city = req.body.city || hospital.city;
            hospital.state = req.body.state || hospital.state;
            hospital.contact = req.body.contact || hospital.contact;
            hospital.address = req.body.address || hospital.address;
            hospital.specialties = req.body.specialties || hospital.specialties;

            const updatedHospital = await hospital.save();
            res.json(updatedHospital);
        } else {
            res.status(404).json({ message: 'Hospital not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getHospitals, addHospital, deleteHospital, updateHospital };
