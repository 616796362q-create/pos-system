const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pos-system';

async function testConnection() {
    console.log('Testing connection to:', MONGO_URI);
    try {
        await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log('SUCCESS: Connected to MongoDB');

        const Product = mongoose.model('Product', new mongoose.Schema({ name: String }));
        console.log('Attempting to count products...');
        const count = await Product.countDocuments();
        console.log('Product count:', count);

        process.exit(0);
    } catch (err) {
        console.error('ERROR: Failed to connect or query MongoDB');
        console.error('Message:', err.message);
        console.error('Reason:', err.reason || 'No specific reason');
        process.exit(1);
    }
}

testConnection();
