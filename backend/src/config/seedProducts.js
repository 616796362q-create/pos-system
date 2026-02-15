const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('../models/Product');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../../.env') });

const products = [
    {
        name: 'Milk 1L',
        barcode: '10001',
        category: 'Dairy',
        costPrice: 0.80,
        sellingPrice: 1.20,
        stockQuantity: 50
    },
    {
        name: 'Bread White',
        barcode: '10002',
        category: 'Bakery',
        costPrice: 0.50,
        sellingPrice: 0.90,
        stockQuantity: 30
    },
    {
        name: 'Eggs (Dozen)',
        barcode: '10003',
        category: 'Dairy',
        costPrice: 1.20,
        sellingPrice: 2.50,
        stockQuantity: 20
    },
    {
        name: 'Coca Cola 500ml',
        barcode: 'soft-001',
        category: 'Beverages',
        costPrice: 0.40,
        sellingPrice: 1.00,
        stockQuantity: 100
    },
    {
        name: 'Basmati Rice 5kg',
        barcode: 'rice-005',
        category: 'Grains',
        costPrice: 4.00,
        sellingPrice: 7.50,
        stockQuantity: 15
    }
];

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pos-system');
        console.log('Connected to MongoDB for product seeding...');

        for (const p of products) {
            const exists = await Product.findOne({ barcode: p.barcode });
            if (!exists) {
                await Product.create(p);
                console.log(`Created product: ${p.name}`);
            } else {
                console.log(`Product already exists: ${p.name}`);
            }
        }

        console.log('Product seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding products:', error);
        process.exit(1);
    }
};

seedProducts();
