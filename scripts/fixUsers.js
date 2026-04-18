const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config({ path: './.env' });

const fixUsers = async () => {
    try {
        console.log('Connecting to:', process.env.MONGODB_URI);
        await mongoose.connect(process.env.MONGODB_URI);

        const count = await User.countDocuments({});
        console.log('Total users in DB:', count);

        const usersWithoutRole = await User.find({ role: { $exists: false } });
        console.log('Users missing role field:', usersWithoutRole.length);

        if (usersWithoutRole.length > 0) {
            const result = await User.updateMany(
                { role: { $exists: false } },
                { $set: { role: 'user' } }
            );
            console.log(`Updated ${result.modifiedCount} users.`);
        }

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

fixUsers();
