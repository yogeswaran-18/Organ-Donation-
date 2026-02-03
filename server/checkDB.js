const mongoose = require('mongoose');
const User = require('./models/User');
const Request = require('./models/Request');
const Pledge = require('./models/Pledge');
const dotenv = require('dotenv');

dotenv.config();

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const userCount = await User.countDocuments();
        const requestCount = await Request.countDocuments();
        const pledgeCount = await Pledge.countDocuments();

        console.log('Database Status:');
        console.log(`Users: ${userCount}`);
        console.log(`Requests: ${requestCount}`);
        console.log(`Pledges: ${pledgeCount}`);

        const admins = await User.find({ role: 'admin' });
        console.log('Admins found:', admins.map(a => a.email));

        process.exit();
    } catch (error) {
        console.error('Error checking DB:', error);
        process.exit(1);
    }
};

checkDB();
