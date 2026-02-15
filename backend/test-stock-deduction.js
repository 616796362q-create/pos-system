const mongoose = require('mongoose');
const Product = require('./src/models/Product');
const Sale = require('./src/models/Sale');
const User = require('./src/models/User'); // dependent
// Mock express-like environment or just direct DB calls

async function testStock() {
    try {
        await mongoose.connect('mongodb://localhost:27017/pos_database_final');
        console.log('Connected.');

        // 1. Create a dummy product
        const initialStock = 100;
        const product = await Product.create({
            name: 'Test Stock Item',
            barcode: 'STOCK_TEST_' + Date.now(),
            sellingPrice: 10,
            costPrice: 5,
            stockQuantity: initialStock,
            category: 'General'
        });
        console.log(`Created product: ${product.name}, Stock: ${product.stockQuantity}`);

        // 2. Simulate Sale Logic (referencing controller logic)
        const saleQty = 5;
        console.log(`Simulating sale of ${saleQty} units...`);

        // Emulate controller logic
        await Product.findByIdAndUpdate(
            product._id,
            { $inc: { stockQuantity: -saleQty } }
        );

        // 3. Verify Stock
        const updatedProduct = await Product.findById(product._id);
        console.log(`Updated Stock: ${updatedProduct.stockQuantity}`);

        if (updatedProduct.stockQuantity === (initialStock - saleQty)) {
            console.log('SUCCESS: Stock deducted correctly.');
        } else {
            console.log('FAILURE: Stock not deducted correctly.');
        }

        // Cleanup
        await Product.findByIdAndDelete(product._id);
        console.log('Cleanup complete.');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

testStock();
