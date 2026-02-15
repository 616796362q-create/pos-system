const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pos-system', {
            serverSelectionTimeoutMS: 5000 // 5 seconds timeout
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
        process.env.DB_CONNECTED = 'true';
    } catch (error) {
        console.error(`MongoDB Connection Error: ${error.message}`);
        console.log('Server switching to IN-MEMORY fallback mode...');
        process.env.DB_CONNECTED = 'false';
    }
};

module.exports = connectDB;
