const mongoose = require('mongoose');
const Hospital = require('./models/Hospital');
const dotenv = require('dotenv');

dotenv.config();

const hospitals = [
    {
        name: 'Apollo Hospitals',
        type: 'Hospital',
        city: 'Chennai',
        state: 'Tamil Nadu',
        contact: '044-28293333',
        address: 'Greams Lane, 21, Greams Rd, Thousand Lights',
        specialties: ['Heart', 'Kidney', 'Liver']
    },
    {
        name: 'Fortis Memorial Research Institute',
        type: 'Hospital',
        city: 'Gurugram',
        state: 'Haryana',
        contact: '0124-4921021',
        address: 'Sector 44, Gurugram',
        specialties: ['Liver', 'Kidney', 'Bone Marrow']
    },
    {
        name: 'ORGAN India (NGO)',
        type: 'NGO',
        city: 'New Delhi',
        state: 'Delhi',
        contact: '011-41838383',
        address: 'Vasant Vihar, New Delhi',
        specialties: ['Awareness', 'Support', 'Pledge']
    },
    {
        name: 'MOHAN Foundation',
        type: 'NGO',
        city: 'Chennai',
        state: 'Tamil Nadu',
        contact: '1800-419-3737',
        address: 'T. Nagar, Chennai',
        specialties: ['Awareness', 'Grief Counseling']
    }
];

const seedHospitals = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Hospital.deleteMany();
        await Hospital.insertMany(hospitals);
        console.log('Hospitals seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedHospitals();
