const mongoose = require('mongoose');

const SaleItemSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    productName: { type: String, required: true }, // Snapshot in case product is deleted
    quantity: { type: Number, required: true },
    priceAtSale: { type: Number, required: true },
    subtotal: { type: Number, required: true }
});

const SaleSchema = new mongoose.Schema({
    cashier: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false // Made optional - will be required when auth is implemented
    },
    customer: { type: String }, // Member name
    delivery: {
        name: String,
        phone: String,
        address: String
    },
    saleItems: [SaleItemSchema],
    totalAmount: { type: Number, required: true },
    taxAmount: { type: Number, default: 0 },
    paymentMethod: {
        type: String,
        required: true
    },
    amountPaid: { type: Number }, // For cash transactions
    changeGiven: { type: Number }, // For cash transactions
    status: {
        type: String,
        enum: ['completed', 'refunded', 'cancelled'],
        default: 'completed'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Sale', SaleSchema);
