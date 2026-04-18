const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');

const checkUsers = async () => {
    try {
        console.log('Connecting to database:', process.env.MONGODB_URI);
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected.');

        const users = await User.find({});
        console.log(`Found ${users.length} users.`);

        const userList = users.map(u => ({
            id: u._id,
            name: u.name,
            email: u.email,
            role: u.role || 'MISSING'
        }));

        console.table(userList);

        const admin = users.find(u => u.role === 'admin' || u.role === 'ADMIN');
        if (admin) {
            console.log(`Found admin: ${admin.email}`);
        } else {
            console.log('NO ADMIN FOUND');
        }

        mongoose.disconnect();
    } catch (error) {
        console.error('Error in checkUsers:', error);
    }
};

checkUsers();
