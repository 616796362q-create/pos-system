const express = require('express');
const router = express.Router();
const Member = require('../models/Member');

// GET all members
router.get('/', async (req, res) => {
    try {
        const members = await Member.find().sort({ createdAt: -1 });
        res.json({ success: true, count: members.length, data: members });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// POST a new member
router.post('/', async (req, res) => {
    try {
        const { name, phone } = req.body;
        if (!name || !phone) {
            return res.status(400).json({ success: false, error: 'Name and phone are required' });
        }

        const existing = await Member.findOne({ phone });
        if (existing) {
            return res.status(400).json({ success: false, error: 'Member with this phone already exists' });
        }

        const member = await Member.create({ name, phone });
        res.status(201).json({ success: true, data: member });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

module.exports = router;
