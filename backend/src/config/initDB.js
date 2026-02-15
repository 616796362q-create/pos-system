const User = require('../models/User');
const Product = require('../models/Product');

const seedData = async () => {
    try {
        console.log('--- Database Initialization Started ---');

        // 1. Seed Users
        const users = [
            { name: 'Cashier 1', password: '123', role: 'cashier' },
            { name: 'Cashier 2', password: '123', role: 'cashier' },
            { name: 'Cashier 3', password: '123', role: 'cashier' },
            { name: 'Cashier 4', password: '123', role: 'cashier' },
            { name: 'Cashier 5', password: '123', role: 'cashier' },
            { name: 'Admin User', password: 'adminpassword', role: 'admin' }
        ];

        for (const u of users) {
            const userExists = await User.findOne({ name: u.name });
            if (!userExists) {
                await User.create(u);
                console.log(`[Init] Created User: ${u.name}`);
            } else {
                if (u.role === 'cashier' && u.password === '123') {
                    userExists.password = u.password;
                    await userExists.save();
                }
            }
        }

        // 2. Seed Sample Products (Only if DB is empty)
        const productCount = await Product.countDocuments();
        if (productCount === 0) {
            const sampleProducts = [
                { name: 'Milk 1L', barcode: '1001', category: 'Dairy', costPrice: 0.80, sellingPrice: 1.20, stockQuantity: 50 },
                { name: 'Bread White', barcode: '1002', category: 'Bakery', costPrice: 0.50, sellingPrice: 0.90, stockQuantity: 30 },
                { name: 'Coca Cola', barcode: '1003', category: 'Beverages', costPrice: 0.40, sellingPrice: 1.00, stockQuantity: 100 }
            ];
            await Product.insertMany(sampleProducts);
            console.log('[Init] Sample products restored.');
        }

        console.log('--- Database Initialization Completed ---');
    } catch (error) {
        console.error('[Init] Error during database initialization:', error.message);
    }
};

module.exports = seedData;
