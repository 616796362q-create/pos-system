const Product = require('../models/Product');

// In-Memory Storage Fallback
let MEMORY_PRODUCTS = [
    { _id: '1', name: 'Fresh Apple', price: 1.50, sellingPrice: 1.50, barcode: '1001', stockQuantity: 50, category: 'Fruits', sku: 'SKU-001' },
    { _id: '2', name: 'Banana Bunch', price: 2.00, sellingPrice: 2.00, barcode: '1002', stockQuantity: 30, category: 'Fruits', sku: 'SKU-002' },
    { _id: '3', name: 'Orange Juice 1L', price: 4.50, sellingPrice: 4.50, barcode: '1003', stockQuantity: 15, category: 'Beverages', sku: 'SKU-003' },
];

// @desc    Get all products
// @route   GET /api/products
const getProducts = async (req, res) => {
    const isOffline = process.env.DB_CONNECTED === 'false';

    try {
        if (isOffline) {
            return res.json({ products: MEMORY_PRODUCTS, dbStatus: 'offline' });
        }
        const products = await Product.find({});
        res.json({ products, dbStatus: 'online' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', dbStatus: 'error' });
    }
};

// @desc    Create a product
// @route   POST /api/products
const createProduct = async (req, res) => {
    const isOffline = process.env.DB_CONNECTED === 'false';
    const { name, barcode, sellingPrice, costPrice, category, stockQuantity, sku } = req.body;

    if (isOffline) {
        const newProduct = {
            _id: Date.now().toString(),
            name,
            barcode,
            sku: sku || `SKU-${Date.now()}`,
            sellingPrice,
            costPrice,
            category,
            stockQuantity
        };
        MEMORY_PRODUCTS.unshift(newProduct);
        return res.status(201).json({ ...newProduct, dbStatus: 'offline' });
    }

    try {
        const barcodeExists = await Product.findOne({ barcode });
        if (barcodeExists) {
            return res.status(400).json({ message: `Product with barcode ${barcode} already exists` });
        }

        if (sku) {
            const skuExists = await Product.findOne({ sku });
            if (skuExists) {
                return res.status(400).json({ message: `Product with SKU ${sku} already exists` });
            }
        }

        const product = await Product.create({
            name,
            barcode,
            sku: sku || `SKU-${Date.now()}`,
            sellingPrice,
            costPrice,
            category,
            stockQuantity
        });

        res.status(201).json({ ...product._doc, dbStatus: 'online' });
    } catch (error) {
        console.error('CREATE_PRODUCT_ERROR:', error);
        res.status(400).json({
            message: 'Invalid product data',
            error: error.message,
            dbStatus: 'online'
        });
    }
};

// @desc Search products
// @route GET /api/products/search?q=query
const searchProducts = async (req, res) => {
    const query = req.query.q;
    const isOffline = process.env.DB_CONNECTED === 'false';

    if (isOffline) {
        const filtered = MEMORY_PRODUCTS.filter(p =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.barcode.includes(query)
        );
        return res.json({ products: filtered, dbStatus: 'offline' });
    }

    try {
        const products = await Product.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { barcode: { $regex: query, $options: 'i' } },
                { sku: { $regex: query, $options: 'i' } }
            ]
        });
        res.json({ products, dbStatus: 'online' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
}

const deleteProduct = async (req, res) => {
    const isOffline = process.env.DB_CONNECTED === 'false';
    const id = req.params.id;

    if (isOffline) {
        MEMORY_PRODUCTS = MEMORY_PRODUCTS.filter(p => p._id !== id);
        return res.json({ message: 'Product removed from memory', dbStatus: 'offline' });
    }

    try {
        const product = await Product.findByIdAndDelete(id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product removed from database', dbStatus: 'online' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id
const updateProduct = async (req, res) => {
    const isOffline = process.env.DB_CONNECTED === 'false';
    const id = req.params.id;
    const { name, barcode, sellingPrice, costPrice, category, stockQuantity, sku } = req.body;

    if (isOffline) {
        const index = MEMORY_PRODUCTS.findIndex(p => p._id === id);
        if (index === -1) {
            return res.status(404).json({ message: 'Product not found' });
        }

        MEMORY_PRODUCTS[index] = {
            ...MEMORY_PRODUCTS[index],
            name: name || MEMORY_PRODUCTS[index].name,
            barcode: barcode || MEMORY_PRODUCTS[index].barcode,
            sellingPrice: sellingPrice !== undefined ? sellingPrice : MEMORY_PRODUCTS[index].sellingPrice,
            costPrice: costPrice !== undefined ? costPrice : MEMORY_PRODUCTS[index].costPrice,
            category: category || MEMORY_PRODUCTS[index].category,
            stockQuantity: stockQuantity !== undefined ? stockQuantity : MEMORY_PRODUCTS[index].stockQuantity,
            sku: sku || MEMORY_PRODUCTS[index].sku
        };

        return res.json({ ...MEMORY_PRODUCTS[index], dbStatus: 'offline' });
    }

    try {
        const product = await Product.findByIdAndUpdate(
            id,
            { name, barcode, sellingPrice, costPrice, category, stockQuantity, sku },
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        res.json({ ...product._doc, dbStatus: 'online' });
    } catch (error) {
        console.error('UPDATE_PRODUCT_ERROR:', error);
        res.status(400).json({
            message: 'Invalid product data',
            error: error.message,
            dbStatus: 'online'
        });
    }
};

module.exports = {
    getProducts,
    createProduct,
    searchProducts,
    deleteProduct,
    updateProduct
};
