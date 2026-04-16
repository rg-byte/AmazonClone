# 🛒 Amazon India Clone — React.js

A full-featured Amazon India clone built with React.js, featuring authentication, cart, checkout, orders, and refund system.

## 🚀 Features

| Feature | Details |
|---|---|
| 🔐 Auth | Sign Up / Login / Logout with validation |
| 🛍️ Products | 10 products across Electronics, Fashion, Books |
| 🔍 Search | Filter by category, price range, sort by price/rating/discount |
| ❤️ Wishlist | Add/remove favourite products |
| 🛒 Cart | Add, update quantity, remove, savings summary |
| 💳 Checkout | 3-step: Address → Payment (COD/UPI/Card/NetBanking) → Review |
| 📦 Orders | Full order history with order ID and status |
| 🔄 Refunds | Select reason, submit request, track refund status |
| ✕ Cancel | Cancel orders with automatic refund initiation |
| 🔔 Toasts | Animated notifications for all actions |
| 🎠 Hero | Auto-rotating hero banner with slide indicators |

## 📁 Project Structure

```
amazon-clone/
├── public/                        ← Put your images here
│   ├── amazon_1.webp
│   ├── amazon_logo.jpg
│   ├── hero_image.jpg
│   ├── buds.webp
│   ├── speaker.jpg
│   ├── lenovokey.jpg
│   ├── snk.jpg
│   ├── snk1.jpg
│   ├── img.jpeg
│   └── key.jpg
├── src/
│   ├── context/
│   │   └── AppContext.jsx         ← Global state management (Context API)
│   ├── components/
│   │   ├── Navbar.jsx             ← Sticky navbar with live search
│   │   ├── ProductCard.jsx        ← Product card with wishlist
│   │   ├── ProductModal.jsx       ← Detailed product popup
│   │   └── Toast.jsx              ← Slide-in notification
│   ├── pages/
│   │   ├── HomePage.jsx           ← Hero carousel + category sections
│   │   ├── LoginPage.jsx          ← Login with demo credentials hint
│   │   ├── SignupPage.jsx         ← Registration form
│   │   ├── CartPage.jsx           ← Full cart management
│   │   ├── CheckoutPage.jsx       ← 3-step checkout flow
│   │   ├── OrdersPage.jsx         ← Orders + Refund/Cancel
│   │   └── SearchPage.jsx         ← Search with filters & sort
│   ├── data/
│   │   └── products.js            ← Product data
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## ⚡ Setup & Run

```bash
# 1. Navigate to project
cd amazon-clone

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

## 🔑 Demo Login
- **Email:** demo@example.com
- **Password:** demo123

## 🛠️ Tech Stack

- **Frontend:** React 18, JSX
- **State Management:** React Context API + useState + useCallback
- **Build Tool:** Vite
- **Routing:** Custom page-based routing (no react-router needed)
- **Styling:** CSS-in-JS (inline styles) — no external CSS framework needed
- **Icons:** Unicode Emojis (no extra dependencies)

## 📝 Resume Description

**Amazon India Clone** — Full-Stack E-Commerce Web App (React.js)
- Developed a full-featured Amazon India clone with React.js using Context API for global state management
- Implemented complete user authentication flow (Sign Up, Login, Logout) with form validation and session handling
- Built a dynamic product catalog with search, category filtering, price range filtering, and multi-criteria sorting
- Designed a 3-step checkout flow supporting multiple payment methods (COD, UPI, Credit/Debit Card, Net Banking)
- Implemented order management system with order history, real-time status tracking, cancel order, and return/refund request functionality
- Added wishlist, toast notification system, and auto-rotating hero banner with slide indicators
- **Tech Stack:** React.js, Context API, React Hooks, Vite, CSS-in-JS
