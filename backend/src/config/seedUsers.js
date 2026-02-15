const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('../models/User');

dotenv.config({ path: './.env' });

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pos-system';

const seedUsers = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing users? User might want to keep them.
        // For this task, let's just add the 5 cashiers if they don't exist.

        const cashiers = [
            { name: 'Cashier 1', email: 'cashier1@pos.com', password: '123', role: 'cashier' },
            { name: 'Cashier 2', email: 'cashier2@pos.com', password: '123', role: 'cashier' },
            { name: 'Cashier 3', email: 'cashier3@pos.com', password: '123', role: 'cashier' },
            { name: 'Cashier 4', email: 'cashier4@pos.com', password: '123', role: 'cashier' },
            { name: 'Cashier 5', email: 'cashier5@pos.com', password: '123', role: 'cashier' },
            { name: 'Admin User', email: 'admin@pos.com', password: '123', role: 'admin' }
        ];

        for (const userData of cashiers) {
            const userExists = await User.findOne({ email: userData.email });
            if (!userExists) {
                await User.create(userData);
                console.log(`Created user: ${userData.name}`);
            } else {
                userExists.password = userData.password;
                await userExists.save();
                console.log(`Updated password for: ${userData.name}`);
            }
        }

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error('Seeding failed:', error.message);
        process.exit(1);
    }
};

seedUsers();
