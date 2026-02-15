const mongoose = require('mongoose');
const User = require('./src/models/User');

async function fixAdmin() {
    try {
        await mongoose.connect('mongodb://localhost:27017/pos_database_final');
        console.log('Connected to MongoDB.');

        const users = await User.find({});
        console.log('--- Current Users in DB ---');
        users.forEach(u => console.log(`Name: ${u.name}, Role: ${u.role}, ID: ${u._id}`));

        // Find any user with "Admin" (case-insensitive) in name or role
        const admins = await User.find({
            $or: [
                { name: /admin/i },
                { role: /admin/i }
            ]
        });

        if (admins.length === 0) {
            console.log('No Admin users found. Creating a default one...');
            await User.create({
                name: 'Admin User',
                password: '123',
                role: 'Admin'
            });
            console.log('Created Admin User / 123');
        } else {
            for (const admin of admins) {
                admin.password = '123';
                await admin.save();
                console.log(`Updated password for ${admin.name} to 123`);
            }
        }

        console.log('--- Reset Complete ---');
        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
}

fixAdmin();
