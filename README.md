# Inventory Management System for AEC Material Businesses

A full-stack web application designed to help Architecture, Engineering, and Construction (AEC) material businesses manage their inventory efficiently.

## Problem Statement

Indian AEC material businesses face critical inventory challenges:
- No visibility over stock levels
- Dead inventory locking up capital
- Poor SKU selection
- Damaged goods going untracked
- Difficulty scaling operations

## Solution

This application provides:
- **Real-time Dashboard** - Live overview of inventory status
- **SKU Health Scoring** - Algorithm-based product performance scoring
- **Smart Alerts** - Low stock and dead stock notifications
- **Transaction Tracking** - Complete audit trail of stock movements
- **Analytics** - Insights for data-driven decisions

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS, Recharts |
| Backend | Express.js, TypeScript, Node.js |
| Database | MongoDB |

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # MongoDB schemas
│   │   ├── routes/          # API routes
│   │   ├── index.ts         # Server entry point
│   │   └── seed.ts          # Database seeder
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── app/                 # Next.js app router pages
│   ├── components/          # Reusable components
│   ├── lib/                 # Utilities and API client
│   ├── package.json
│   └── tsconfig.json
│
├── SOLUTION.md              # Detailed solution document
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- MongoDB installed locally or MongoDB Atlas account
- npm or yarn package manager

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd Shubham_assignment
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Update MongoDB URI in .env if needed
# MONGODB_URI=mongodb://localhost:27017/inventory_db

# Seed the database with sample data
npm run seed

# Start the development server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. Access the Application

Open your browser and go to `http://localhost:3000`

## API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get single product |
| POST | /api/products | Create product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/transactions | Get all transactions |
| POST | /api/transactions | Create transaction |
| GET | /api/transactions/product/:id | Get product transactions |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/categories | Get all categories |
| POST | /api/categories | Create category |
| PUT | /api/categories/:id | Update category |
| DELETE | /api/categories/:id | Delete category |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/analytics/dashboard | Dashboard statistics |
| GET | /api/analytics/health-scores | Product health scores |
| GET | /api/analytics/category-stats | Category statistics |
| GET | /api/analytics/product-performance | Top/bottom performers |
| GET | /api/analytics/inventory-trends | Stock movement trends |

## Features

### Dashboard
- Overview cards (Total SKUs, Low Stock, Dead Stock, Inventory Value)
- Stock movement trend chart (7-day)
- SKU health distribution donut chart
- Category value distribution pie chart
- Low stock alerts
- Recent transactions list

### Products
- Add/Edit/Delete products
- Search and filter by category
- Quick filters for low stock and dead stock
- Health score badges
- Stock level indicators

### Transactions
- Quick action buttons for Stock In/Out/Damaged/Adjust
- Transaction type filters
- Full transaction history
- Stock change tracking

### Analytics
- 30-day inventory trend analysis
- Top performing products
- Products needing attention
- Category-wise performance metrics
- Complete health score breakdown

## Health Score Algorithm

Products are scored 0-100 based on:
- **Sales Velocity (40%)** - Units sold per day
- **Stock Turnover (30%)** - Ratio of sold units to average stock
- **Recency (30%)** - Days since last sale

Categories:
- 🟢 **Healthy** (70-100): Fast-moving products
- 🟡 **Warning** (40-69): Monitor closely
- 🔴 **Critical** (0-39): Consider clearance/discontinuation

## Deployment

### Backend (Railway/Render)
1. Push code to GitHub
2. Connect to Railway or Render
3. Add environment variables (MONGODB_URI, PORT)
4. Deploy

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable (NEXT_PUBLIC_API_URL)
4. Deploy

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/inventory_db
NODE_ENV=development
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Assumptions Made

1. Single warehouse/location system
2. Manual data entry (no barcode scanner integration)
3. Single user/business (no multi-tenancy)
4. Indian Rupee (INR) as currency
5. Categories pre-seeded for AEC materials

## Future Enhancements

- [ ] Barcode/QR code scanning
- [ ] Multi-warehouse support
- [ ] User authentication & roles
- [ ] Supplier management
- [ ] PDF/Excel report exports
- [ ] Mobile application
- [ ] Predictive reordering with ML

## License

MIT
