const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, 'Please add a product name'], 
    trim: true 
  },
  sku: { 
    type: String, 
    unique: true,
    sparse: true // Allow null if not provided, but unique if present
  }, 
  barcode: { 
    type: String, 
    unique: true, 
    required: [true, 'Please add a barcode'] 
  }, 
  category: { 
    type: String, // Storing category name for simplicity, or ref if Category model exists
    required: true 
  },
  costPrice: { 
    type: Number, 
    required: [true, 'Please add a cost price'] 
  }, 
  sellingPrice: { 
    type: Number, 
    required: [true, 'Please add a selling price'] 
  },
  taxRate: { 
    type: Number, 
    default: 0 
  },
  stockQuantity: { 
    type: Number, 
    default: 0 
  },
  lowStockThreshold: { 
    type: Number, 
    default: 10 
  },
  imageUrl: {
    type: String
  },
  expiryDate: {
    type: Date
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Index for search performance
ProductSchema.index({ name: 'text', barcode: 'text', sku: 'text' });

module.exports = mongoose.model('Product', ProductSchema);
