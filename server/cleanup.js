const mongoose = require('mongoose');
const Pledge = require('./models/Pledge');
const Organ = require('./models/Organ');
const dotenv = require('dotenv');

dotenv.config();

const cleanup = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Clean up Pledges: Keep only one per user
        const pledges = await Pledge.find({});
        const uniquePledgeUsers = new Set();
        for (const pledge of pledges) {
            if (uniquePledgeUsers.has(pledge.user.toString())) {
                await Pledge.deleteOne({ _id: pledge._id });
                console.log(`Deleted duplicate pledge for user ${pledge.user}`);
            } else {
                uniquePledgeUsers.add(pledge.user.toString());
            }
        }

        // Clean up Organs: Keep only one per user+organType combination
        const organs = await Organ.find({ status: 'available' });
        const uniqueOrganKeys = new Set();
        for (const organ of organs) {
            const key = `${organ.donor.toString()}-${organ.organType}`;
            if (uniqueOrganKeys.has(key)) {
                await Organ.deleteOne({ _id: organ._id });
                console.log(`Deleted duplicate organ listing: ${organ.organType} for donor ${organ.donor}`);
            } else {
                uniqueOrganKeys.add(key);
            }
        }

        console.log('Cleanup completed successfully!');
        process.exit();
    } catch (error) {
        console.error('Error during cleanup:', error);
        process.exit(1);
    }
};

cleanup();
