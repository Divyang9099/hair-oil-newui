# 🚀 MERN Stack Premium Ecommerce Platform

Welcome to the **Premium Ecommerce Platform** source code. This is a production-ready, full-stack e-commerce solution built with the latest technologies: **MongoDB, Express, React (Vite+TypeScript), and Node.js**.

Designed for scalability, security, and a premium user experience.

---

## ✨ Key Features

### 🛍️ User Experience (Frontend)
*   **Responsive Industrial Design**: Mobile-first, professional UI with anti-gravity animations.
*   **Advanced Product Filtering**: Sort by price, category, and new arrivals.
*   **Real-time Search**: Instant product lookup.
*   **Shopping Cart & Wishlist**: Optimized cart management with local storage persistence.
*   **Secure Checkout**: Integration ready for Stripe/Razorpay.

### ⚙️ Powerful Backend (API)
*   **Authentication**: JWT-based auth with Role-Based Access Control (Admin/User).
*   **Inventory Management**: Real-time stock tracking and low-stock alerts.
*   **Image Management**: Integrated AWS S3 support for high-performance image hosting.
*   **Security**: Rate limiting, Helmet protections, and Data sanitization.

### 📊 Admin Dashboard
*   **Product Management**: Create, edit, and delete products with image uploads.
*   **Order Tracking**: View order status and manage customer deliveries.
*   **Analytics**: (Extendable) functionality for sales tracing.

---

## 🛠️ Technology Stack

*   **Frontend**: React 19, TypeScript, Vite, TailwindCSS
*   **Backend**: Node.js, Express.js (v5)
*   **Database**: MongoDB (Mongoose)
*   **Storage**: AWS S3
*   **Authentication**: JWT & Bcrypt

---

## 🚀 Quick Start Guide

Follow these steps to get the project running locally in under 5 minutes.

### Prerequisites
*   Node.js (v18 or higher)
*   MongoDB (Local or Atlas URL)

### 1. Backend Setup
```bash
cd ecommerce-website
npm install
cp .env.example .env  # Configure your keys here
npm start
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:5173` and backend on `http://localhost:5000`.

---

## 📂 Project Structure

```
ecommerce-website/
├── src/                # Backend Source Code
│   ├── controllers/    # Route controllers
│   ├── models/         # Mongoose Models
│   └── routes/         # API Routes
├── frontend/           # React Application
│   ├── src/
│   │   ├── pages/      # Application Pages
│   │   └── components/ # Reusable UI Components
└── uploads/            # Local storage temp
```

---

## 📞 Support & License

This code is sold under a **Commercial License**. You are free to:
*   Use this code for your own commercial projects.
*   Use this code for client projects.

**Need Help?**
Contact the developer via Gumroad for support inquiries.

---
*Built with ❤️ for developers.*