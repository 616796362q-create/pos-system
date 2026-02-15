const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const Product = require('./src/models/Product');

dotenv.config();

const diagnostic = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pos-system');
        console.log('--- DATABASE DIAGNOSTIC ---');
        console.log('DB Name:', mongoose.connection.name);

        const userCount = await User.countDocuments();
        const productCount = await Product.countDocuments();

        console.log('Total Users:', userCount);
        console.log('Total Products:', productCount);

        const users = await User.find({}, 'name role');
        console.log('Users in DB:');
        users.forEach(u => console.log(` - ${u.name} (${u.role})`));

        const products = await Product.find({}, 'name barcode');
        console.log('Products in DB:');
        products.forEach(p => console.log(` - ${p.name} (${p.barcode})`));

        console.log('--- END DIAGNOSTIC ---');
        process.exit();
    } catch (error) {
        console.error('Diagnostic failed:', error);
        process.exit(1);
    }
};

diagnostic();
