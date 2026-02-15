const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const Product = require('./src/models/Product');

dotenv.config();

const superReset = async () => {
    try {
        console.log('🚀 Starting SUPER RESET...');
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pos-system');

        console.log('🗑️ Wiping ALL Users...');
        await User.deleteMany({});

        console.log('🗑️ Wiping ALL Products...');
        await Product.deleteMany({});

        console.log('🧹 Dropping old indexes...');
        try {
            await User.collection.dropIndexes();
            console.log('✅ All User indexes dropped.');
        } catch (e) {
            console.log('⚠️ Note: No indexes to drop or already clean.');
        }

        console.log('🆕 Seeding Fresh Data...');
        const users = [
            { name: 'Cashier 1', password: '123', role: 'cashier' },
            { name: 'Cashier 2', password: '123', role: 'cashier' },
            { name: 'Cashier 3', password: '123', role: 'cashier' },
            { name: 'Cashier 4', password: '123', role: 'cashier' },
            { name: 'Cashier 5', password: '123', role: 'cashier' },
            { name: 'Admin User', password: '123', role: 'admin' }
        ];
        await User.create(users);

        const products = [
            { name: 'Milk 1L', barcode: '10001', category: 'Dairy', costPrice: 0.80, sellingPrice: 1.20, stockQuantity: 50 },
            { name: 'Bread White', barcode: '10002', category: 'Bakery', costPrice: 0.50, sellingPrice: 0.90, stockQuantity: 30 },
            { name: 'Eggs (Dozen)', barcode: '10003', category: 'Dairy', costPrice: 1.20, sellingPrice: 2.50, stockQuantity: 20 },
            { name: 'Coca Cola 500ml', barcode: 'soft-001', category: 'Beverages', costPrice: 0.40, sellingPrice: 1.00, stockQuantity: 100 },
            { name: 'Basmati Rice 5kg', barcode: 'rice-005', category: 'Grains', costPrice: 4.00, sellingPrice: 7.50, stockQuantity: 15 }
        ];
        await Product.create(products);

        console.log('✨ SUCCESS! Database is now 100% Clean and Updated.');
        console.log('👉 Now go to MongoDB Compass and CLICK THE REFRESH BUTTON (Circular Arrow).');
        process.exit();
    } catch (error) {
        console.error('❌ Reset Failed:', error);
        process.exit(1);
    }
};

superReset();
