const mongoose = require('mongoose');
const MONGO_URI = 'mongodb://localhost:27017/pos_database_final';
const CASHIER_ID = '6991d2ad6a8ce2415ac112ae';

async function update() {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to DB');
        const result = await mongoose.connection.db.collection('sales').updateMany(
            { cashier: null },
            { $set: { cashier: new mongoose.Types.ObjectId(CASHIER_ID) } }
        );
        console.log(`Successfully updated ${result.modifiedCount} sales to Cashier 1`);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

update();
