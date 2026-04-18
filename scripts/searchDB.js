const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: './.env' });

const test = async () => {
    try {
        // Connect to the cluster without a specific database
        const uri = process.env.MONGODB_URI.split('.net/')[0] + '.net/';
        await mongoose.connect(uri);
        const admin = mongoose.connection.db.admin();
        const dbs = await admin.listDatabases();
        console.log('Databases:', dbs.databases.map(d => d.name));

        for (const dbInfo of dbs.databases) {
            const db = mongoose.connection.useDb(dbInfo.name);
            const colls = await db.db.listCollections().toArray();
            console.log(`DB: ${dbInfo.name} -> Collections:`, colls.map(c => c.name));
            if (colls.some(c => c.name === 'users')) {
                const count = await db.collection('users').countDocuments({});
                console.log(`DB: ${dbInfo.name} has ${count} users.`);
            }
        }
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};
test();
