const Sale = require('../models/Sale');
const Product = require('../models/Product');

// @desc    Create a new sale
// @route   POST /api/sales
// @access  Public (should be protected in production)
exports.createSale = async (req, res) => {
    try {
        const { saleItems, totalAmount, taxAmount, paymentMethod, amountPaid, changeGiven } = req.body;

        // Validate required fields
        if (!saleItems || saleItems.length === 0) {
            return res.status(400).json({ success: false, message: 'Sale items are required' });
        }

        if (!totalAmount || !paymentMethod) {
            return res.status(400).json({ success: false, message: 'Total amount and payment method are required' });
        }

        // For now, cashier is optional (will be null until auth is implemented)
        // In production, get cashier from auth token

        // Create sale
        const sale = await Sale.create({
            cashier: req.body.cashier || null,
            saleItems,
            totalAmount,
            taxAmount: taxAmount || 0,
            paymentMethod,
            amountPaid: amountPaid || totalAmount,
            changeGiven: changeGiven || 0,
            status: 'completed',
            customer: req.body.customer,
            delivery: req.body.delivery
        });

        // Update product stock quantities
        for (const item of saleItems) {
            await Product.findByIdAndUpdate(
                item.product,
                { $inc: { stockQuantity: -item.quantity } }
            );
        }

        res.status(201).json({
            success: true,
            message: 'Sale completed successfully',
            sale
        });
    } catch (error) {
        console.error('Error creating sale:', error);
        res.status(500).json({
            success: false,
            message: 'Error processing sale',
            error: error.message
        });
    }
};

// @desc    Get all sales
// @route   GET /api/sales
// @access  Public
exports.getAllSales = async (req, res) => {
    try {
        const { cashierId } = req.query;
        const query = cashierId ? { cashier: cashierId } : {};

        const sales = await Sale.find(query)
            .populate('cashier', 'name')
            .sort({ createdAt: -1 })
            .limit(100);

        res.status(200).json({
            success: true,
            count: sales.length,
            sales
        });
    } catch (error) {
        console.error('Error fetching sales:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching sales',
            error: error.message
        });
    }
};

// @desc    Get sale by ID
// @route   GET /api/sales/:id
// @access  Public
exports.getSaleById = async (req, res) => {
    try {
        const sale = await Sale.findById(req.params.id);

        if (!sale) {
            return res.status(404).json({
                success: false,
                message: 'Sale not found'
            });
        }

        res.status(200).json({
            success: true,
            sale
        });
    } catch (error) {
        console.error('Error fetching sale:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching sale',
            error: error.message
        });
    }
};

// @desc    Void/Cancel a sale
// @route   PUT /api/sales/:id/void
// @access  Public
exports.voidSale = async (req, res) => {
    try {
        const sale = await Sale.findById(req.params.id);

        if (!sale) {
            return res.status(404).json({
                success: false,
                message: 'Sale not found'
            });
        }

        if (sale.status === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: 'Sale is already cancelled'
            });
        }

        // Restore product stock
        for (const item of sale.saleItems) {
            await Product.findByIdAndUpdate(
                item.product,
                { $inc: { stockQuantity: item.quantity } }
            );
        }

        sale.status = 'cancelled';
        await sale.save();

        res.status(200).json({
            success: true,
            message: 'Sale voided successfully',
            sale
        });
    } catch (error) {
        console.error('Error voiding sale:', error);
        res.status(500).json({
            success: false,
            message: 'Error voiding sale',
            error: error.message
        });
    }
};
