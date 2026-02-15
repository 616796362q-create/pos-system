const User = require('../models/User');

// @desc    Get all users
// @route   GET /api/users
// @access  Public (Should be Private/Admin)
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// @desc    Create a user
// @route   POST /api/users
// @access  Public (Should be Private/Admin)
exports.createUser = async (req, res) => {
    try {
        const user = await User.create(req.body);
        res.status(201).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

// @desc    Log user in
// @route   POST /api/users/login
// @access  Public
exports.login = async (req, res) => {
    try {
        const { name, password } = req.body;
        console.log(`--- LOGIN ATTEMPT ---`);
        console.log(`Name: [${name}], Password: [${password}]`);

        if (!name || !password) {
            console.log('MISSING CREDENTIALS');
            return res.status(400).json({ success: false, error: 'Please provide a name and password' });
        }

        // Case-insensitive search for name
        const user = await User.findOne({ name: { $regex: new RegExp(`^${name}$`, 'i') } }).select('+password');

        if (!user) {
            console.log(`USER NOT FOUND: ${name}`);
            return res.status(401).json({ success: false, error: 'User not found' });
        }

        console.log(`USER FOUND: ${user.name}, Role: ${user.role}`);
        const isMatch = await user.matchPassword(password);
        console.log(`PASSWORD MATCH: ${isMatch}`);

        if (!isMatch) {
            console.log(`LOGIN FAILED: Password mismatch for user ${name}`);
            return res.status(401).json({ success: false, error: 'Invalid credentials' });
        }

        console.log(`LOGIN SUCCESS: User ${user.name} logged in`);

        res.status(200).json({
            success: true,
            data: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};
// @desc    Update a user
// @route   PUT /api/users/:id
// @access  Public (Should be Private/Admin)
exports.updateUser = async (req, res) => {
    try {
        let user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        user = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};

// @desc    Delete a user
// @route   DELETE /api/users/:id
// @access  Public (Should be Private/Admin)
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        await user.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
};
