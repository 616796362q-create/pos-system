# 🏪 SuperPOS - Point of Sale System

Modern, full-stack POS system built with Next.js, Node.js, Express, and MongoDB.

## 🌐 Live Demo

**Website**: [Your Vercel URL will be here]

## ✨ Features

- 💰 **POS Interface** - Fast checkout with barcode scanning
- 📊 **Dashboard** - Real-time analytics and reporting
- 📦 **Inventory Management** - Track products and stock levels
- 👥 **User Management** - Multi-user support with roles
- 🧾 **Receipt Printing** - Professional receipt generation
- 📱 **Responsive Design** - Works on desktop and mobile
- 🔒 **Secure** - JWT authentication and authorization

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ 
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd pos-system
```

2. **Install dependencies**
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend && npm install

# Install frontend dependencies  
cd ../frontend && npm install
```

3. **Setup environment variables**
```bash
# Backend (.env)
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI
```

4. **Run the application**
```bash
# From root directory
npm run electron:dev

# Or run separately:
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

5. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Default login: Username: `Cashier 1`, Password: `123`

## 🌍 Deploy to Web (FREE Hosting)

Follow the comprehensive guide: [deployment_guide.md](./deployment_guide.md)

**Quick Summary:**
1. MongoDB Atlas (Database) - FREE
2. Railway (Backend) - FREE  
3. Vercel (Frontend) - FREE

Total cost: **$0/month**

## 📁 Project Structure

```
pos-system/
├── backend/           # Node.js + Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── config/
│   └── server.js
├── frontend/          # Next.js application
│   ├── src/
│   │   ├── app/       # Pages (App Router)
│   │   ├── components/
│   │   └── context/
│   └── next.config.ts
├── main.js           # Electron entry point
└── package.json      # Root package file
```

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB + Mongoose
- **Authentication**: JWT

### Desktop
- **Framework**: Electron

## 📝 API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Sales
- `GET /api/sales` - Get all sales
- `POST /api/sales` - Create sale
- `GET /api/sales/:id` - Get sale by ID

### Users
- `GET /api/users` - Get all users
- `POST /api/users/login` - User login
- `POST /api/users` - Create user

## 🔐 Default Users

| Username | Password | Role |
|----------|----------|------|
| Admin | admin123 | admin |
| Cashier 1 | 123 | cashier |

**⚠️ Change these passwords immediately in production!**

## 📄 License

MIT License - feel free to use for commercial projects

## 🤝 Support

For deployment help, see [deployment_guide.md](./deployment_guide.md)

---

Made with ❤️ for small businesses
