const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

// Connect to database
// connectDB(); // Called in server.js usually, or here. Let's call in server.js

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', require('./src/routes/productRoutes'));
app.use('/api/sales', require('./src/routes/saleRoutes'));
app.use('/api/users', require('./src/routes/userRoutes'));
app.use('/api/members', require('./src/routes/memberRoutes'));

app.get('/', (req, res) => {
    res.send('<h1>POS API is Running Successfully!</h1><p>The backend is working fine. To use the software, please go to: <a href="http://localhost:3000">http://localhost:3000</a></p>');
});

module.exports = app;
