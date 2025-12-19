# Inventory Management Solution for AEC Material Businesses

## Problem Statement

Indian AEC (Architecture, Engineering, and Construction) material businesses face critical inventory management challenges:

1. **No Visibility** - Lack of real-time insight into stock levels
2. **Dead Inventory** - Capital locked in non-moving stock
3. **Poor SKU Selection** - Stocking items that don't sell well
4. **Damaged Inventory** - Losses from mishandling and storage issues
5. **Scaling Challenges** - Cannot grow operations without proper systems

These issues lead to **low net margins** and **low confidence** in business scaling.

---

## Our Solution: Smart Inventory Management System

We've built a web-based inventory management system specifically designed for AEC material businesses. The solution provides **real-time visibility**, **smart analytics**, and **actionable insights**.

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                    (Next.js + TypeScript)                        │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌────────────┐ │
│  │  Dashboard  │ │  Products   │ │ Transactions│ │  Analytics │ │
│  │   Overview  │ │  Management │ │  Stock I/O  │ │   Reports  │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ REST API
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         BACKEND                                  │
│                   (Express.js + TypeScript)                      │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌────────────┐ │
│  │  Products   │ │ Transactions│ │  Categories │ │  Analytics │ │
│  │    API      │ │     API     │ │     API     │ │    API     │ │
│  └─────────────┘ └─────────────┘ └─────────────┘ └────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        DATABASE                                  │
│                        (MongoDB)                                 │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────────────┐│
│  │  Products   │ │ Transactions│ │        Categories           ││
│  │ Collection  │ │  Collection │ │        Collection           ││
│  └─────────────┘ └─────────────┘ └─────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

---

## How We Solve Each Problem

### 1. No Visibility → Real-Time Dashboard

**Problem**: Business owners don't know what's in stock at any given time.

**Solution**:
- Live dashboard showing current stock levels for all products
- Category-wise breakdown of inventory
- Total inventory value calculation
- Search and filter capabilities

```
┌────────────────────────────────────────────────────────────┐
│                    DASHBOARD OVERVIEW                       │
├──────────────┬──────────────┬──────────────┬───────────────┤
│  Total SKUs  │  Low Stock   │  Dead Stock  │ Total Value   │
│     150      │     12       │      8       │   ₹4,20,000   │
└──────────────┴──────────────┴──────────────┴───────────────┘
```

### 2. Dead Inventory → SKU Health Scoring Algorithm

**Problem**: Capital stuck in products that don't sell.

**Solution**: We calculate a **Health Score** for each SKU based on:

```
Health Score Formula:
─────────────────────
Score = (Sales Velocity × 40) + (Stock Turnover × 30) + (Recency × 30)

Where:
- Sales Velocity = Units sold per day (normalized 0-100)
- Stock Turnover = (Units Sold / Average Stock) × 100
- Recency = Days since last sale (inverted, normalized 0-100)

Health Categories:
- 🟢 Healthy (Score > 70): Fast-moving, keep stocking
- 🟡 Warning (Score 40-70): Monitor closely
- 🔴 Critical (Score < 40): Consider clearance/discontinue
```

**Visual Indicator on Dashboard**:
| SKU | Product | Stock | Last Sale | Health |
|-----|---------|-------|-----------|--------|
| TL-001 | Italian Marble 2x2 | 150 | 2 days ago | 🟢 85 |
| CM-042 | OPC Cement 50kg | 5 | 5 days ago | 🟡 55 |
| PP-018 | PVC Pipe 4inch | 200 | 45 days ago | 🔴 25 |

### 3. Poor SKU Selection → Analytics & Insights

**Problem**: Stocking wrong products that customers don't want.

**Solution**:
- **Category Performance**: See which categories sell best
- **Top/Bottom Performers**: Identify best and worst selling SKUs
- **Trend Analysis**: Stock movement over time (charts)
- **Velocity Tracking**: Fast, Medium, Slow moving classification

```
Product Velocity Classification:
────────────────────────────────
FAST   │ Sold > 10 units/week  │ Stock more, never run out
MEDIUM │ Sold 3-10 units/week  │ Maintain optimal levels
SLOW   │ Sold < 3 units/week   │ Reduce stock, consider removal
```

### 4. Damaged Inventory → Transaction Logging

**Problem**: No record of damages, losses go untracked.

**Solution**:
- Every stock movement is logged (IN, OUT, DAMAGED, ADJUSTED)
- Damage transactions require notes/reason
- Monthly damage reports for analysis
- Accountability through transaction history

**Transaction Types**:
| Type | Description | Use Case |
|------|-------------|----------|
| STOCK_IN | New inventory received | Purchase from supplier |
| STOCK_OUT | Inventory sold/dispatched | Customer sales |
| DAMAGED | Inventory damaged/spoiled | Breakage, water damage |
| ADJUSTED | Manual correction | Audit corrections |

### 5. Scaling Challenges → Low Stock Alerts & Reorder Points

**Problem**: Cannot scale without knowing when to reorder.

**Solution**:
- **Minimum Stock Level**: Set per product
- **Low Stock Alerts**: Dashboard highlights items below threshold
- **Reorder Suggestions**: Based on sales velocity

```
Low Stock Alert Logic:
──────────────────────
IF current_stock <= minimum_stock_level THEN
    Show in "Low Stock" section
    Calculate suggested reorder quantity:
    Reorder Qty = (Average Daily Sales × 14 days) - Current Stock
```

---

## Data Models

### Product Model
```typescript
{
  sku: string;           // Unique identifier (e.g., "TL-001")
  name: string;          // Product name
  description: string;   // Product details
  category: ObjectId;    // Reference to Category
  currentStock: number;  // Current quantity in inventory
  unit: string;          // Unit of measurement (pcs, kg, sqft)
  costPrice: number;     // Purchase price
  sellingPrice: number;  // Selling price
  minStockLevel: number; // Reorder point
  location: string;      // Warehouse location
  lastSaleDate: Date;    // For velocity calculation
  totalSold: number;     // Lifetime units sold
  healthScore: number;   // Calculated health (0-100)
}
```

### Transaction Model
```typescript
{
  product: ObjectId;     // Reference to Product
  type: enum;            // STOCK_IN, STOCK_OUT, DAMAGED, ADJUSTED
  quantity: number;      // Units affected
  previousStock: number; // Stock before transaction
  newStock: number;      // Stock after transaction
  notes: string;         // Reason/description
  createdAt: Date;       // Timestamp
}
```

### Category Model
```typescript
{
  name: string;          // Category name (e.g., "Tiles", "Cement")
  description: string;   // Category details
  productCount: number;  // Number of products
}
```

---

## Key Features Implemented

### Dashboard
- [x] Overview cards (Total SKUs, Low Stock, Dead Stock, Value)
- [x] Stock level trends chart
- [x] Category distribution pie chart
- [x] Recent transactions list
- [x] Low stock alerts section

### Product Management
- [x] Add new products with all details
- [x] Edit existing products
- [x] Delete products
- [x] Search and filter products
- [x] View product health scores
- [x] Bulk import (future enhancement)

### Stock Transactions
- [x] Quick Stock In (purchases)
- [x] Quick Stock Out (sales)
- [x] Record damages
- [x] Manual adjustments
- [x] Transaction history

### Analytics
- [x] SKU health scores
- [x] Sales velocity tracking
- [x] Category performance
- [x] Dead stock identification
- [x] Inventory value tracking

---

## Non-Tech Recommendations

While technology solves visibility and tracking, these operational practices maximize ROI:

1. **Physical Organization**
   - Label all storage locations
   - Implement zone-based storage (fast-movers near dispatch)
   - FIFO (First In, First Out) for perishables

2. **Standard Operating Procedures**
   - Daily stock counts for high-value items
   - Weekly full inventory audits
   - Documented receiving procedures

3. **Staff Training**
   - Train staff on app usage
   - Accountability for transactions
   - Damage handling protocols

4. **Supplier Management**
   - Negotiate return policies for dead stock
   - Just-in-time ordering for slow movers
   - Bulk discounts for fast movers

---

## Technology Stack

| Layer | Technology | Why |
|-------|------------|-----|
| Frontend | Next.js 14 + TypeScript | Server components, great DX |
| Styling | Tailwind CSS | Rapid UI development |
| Charts | Recharts | React-native charts, lightweight |
| Backend | Express.js + TypeScript | Flexible, fast development |
| Database | MongoDB | Flexible schema, great for products |
| Deployment | Vercel + Railway | Easy, scalable, free tier |

---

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
| GET | /api/analytics/dashboard | Dashboard stats |
| GET | /api/analytics/health-scores | All product health scores |
| GET | /api/analytics/category-stats | Category-wise analytics |

---

## Assumptions Made

1. **Single Warehouse**: System designed for single location (can extend to multi-warehouse)
2. **Manual Entry**: No barcode scanner integration (UI supports quick entry)
3. **No Multi-tenancy**: Single business use (can add auth for multi-tenant)
4. **INR Currency**: Prices in Indian Rupees
5. **AEC Focus**: Categories pre-seeded for construction materials

---

## Future Enhancements

1. **Barcode/QR Scanning**: Mobile camera integration
2. **Supplier Management**: Track vendors, purchase orders
3. **Multi-warehouse**: Location-based inventory
4. **User Roles**: Admin, Manager, Staff permissions
5. **Reports Export**: PDF/Excel reports
6. **Mobile App**: React Native companion app
7. **Predictive Reordering**: ML-based demand forecasting

---

## Conclusion

This inventory management system directly addresses the core problems faced by AEC material businesses:

| Problem | Solution | Impact |
|---------|----------|--------|
| No visibility | Real-time dashboard | Know stock levels instantly |
| Dead inventory | Health scoring | Identify & clear non-movers |
| Poor SKUs | Analytics & velocity | Stock what sells |
| Damaged goods | Transaction logging | Track & reduce losses |
| Scaling issues | Alerts & insights | Confident growth |

The system is designed to be **simple to use** (minimal training), **actionable** (not just data, but insights), and **scalable** (grow with the business).
