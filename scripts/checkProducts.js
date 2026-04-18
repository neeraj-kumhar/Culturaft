const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '../.env') });

const Product = require('../models/Product');

const checkProducts = async () => {
    try {
        console.log('Connecting to database...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected.');

        const products = await Product.find({});
        console.log(`Found ${products.length} products.`);

        const list = products.map(p => ({
            id: p._id,
            title: p.title,
            category: p.category
        }));

        console.table(list);

        mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
};

checkProducts();
