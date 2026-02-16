# POS System - Full Stack Application

A professional Point of Sale (POS) system built with Next.js, Node.js, and MongoDB.

## Features
- **Dashboard**: Real-time sales analytics with Recharts.
- **POS Interface**: Fast, terminal-style interface for cashiers.
- **Inventory Management**: Track stock, prices, and categories.
- **Cashier Isolation**: Data is separated by cashier for better security and accountability.
- **Admin Panel**: Full access to all transactions and system settings.

## Tech Stack
- **Frontend**: Next.js, React, Tailwind CSS, Lucide React, Recharts.
- **Backend**: Node.js, Express, MongoDB/Mongoose.
- **Desktop**: Electron (for standalone application support).

## Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 3. Startup
Use the `START-APP.bat` file in the root directory to launch all services at once.

## Database
The system connects to MongoDB at `mongodb://localhost:27017/pos_database_final`.
Ensure your local MongoDB server is running.

## License
MIT
