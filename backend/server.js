const app = require('./app');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const initDB = require('./src/config/initDB');

// Load env vars
dotenv.config();

// Connect to database
connectDB().then(() => {
    // Run automated seeding/initialization
    initDB();
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Handle server errors (like port in use)
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Error: Port ${PORT} is already in use. Please close other terminals or processes.`);
    } else {
        console.error(`Server Error: ${err.message}`);
    }
});
