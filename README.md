# 🛒 Full Stack Grocery eCommerce Platform

A modern **full-stack grocery eCommerce application** built with **Next.js, React, Node.js, Express, and MongoDB**, featuring a complete **customer storefront** and **admin dashboard** with secure authentication, product management, analytics, and order processing.

This project is designed with **scalability, performance, and real-world production architecture** in mind.

---

# 🌐 Live URL

**Client Store:**
[https://grocery-store-client-tau.vercel.app](https://grocery-store-client-tau.vercel.app)

**Admin Dashboard:**
[https://grocery-store-admin.vercel.app](https://grocery-store-admin.vercel.app)

⚠️ Some admin features require authentication credentials.

---

# 🚀 Tech Stack

## Frontend (Client Store)

* **Next.js 16 + React 19**
* **Material UI + Tailwind CSS**
* **Firebase Authentication**
* **Axios for API communication**
* **Swiper, Image Zoom, Range Slider, Phone Input**
* **React Hot Toast notifications**

### Key Capabilities

* Product browsing and filtering
* Cart and checkout flow
* Secure authentication and sessions
* Fully responsive modern UI
* Interactive image zoom and sliders

---

## Admin Dashboard

* **Next.js 16 + React 19**
* **Material UI + Tailwind CSS**
* **Recharts for analytics**
* **Firebase authentication with secure cookies**

### Admin Features

* Product CRUD management
* Category and inventory control
* Order tracking and status updates
* Analytics dashboard with charts
* Secure admin authentication

---

## Backend Server

* **Node.js + Express 5**
* **MongoDB + Mongoose**
* **JWT authentication**
* **Cloudinary image uploads**
* **Multer file handling**
* **Nodemailer email services**
* **Security middleware (Helmet, CORS, Cookie Parser)**

### Backend Responsibilities

* REST APIs for products, users, and orders
* Authentication and authorization
* Image storage and delivery
* Email notifications
* Secure session handling

---

# 📂 Project Structure

```
root/
│
├── admin/         # Admin dashboard (Next.js)
├── grocery-store/ # Customer storefront (Next.js)
└── server/        # Express + MongoDB API
```

---

# ⚙️ Installation & Setup

## 1. Clone Repository

```
git clone https://github.com/Amit-0011/grocery-store.git
cd grocery-store
```

## 2. Install Dependencies & Run

### Client Store

```
cd grocery-store
npm install
npm run dev
```

### Admin Panel

```
cd admin
npm install
npm run dev
```

### Backend Server

```
cd server
npm install
npm run dev
```

---

# 🔐 Environment Configuration Guide

This project uses **separate environment variables** for:

* Backend server
* Client storefront
* Admin dashboard

❗ Never commit real credentials to GitHub.
Always use `.env.local` or deployment-level secrets.

---

# 📦 Backend (`server/.env`)

```
PORT=8080

# Database
MONGODB_URI=

# JWT Authentication
SECRET_KEY_ACCESS_TOKEN=
SECRET_KEY_REFRESH_TOKEN=
JSON_WEB_TOKEN_SECRET_KEY=

# Email Service (Nodemailer)
EMAIL=
EMAIL_PASS=

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Client URL for CORS
CLIENT_URL=http://localhost:3000
```

---

# 🛍️ Frontend Store (`grocery-store/.env.local`)

```
NEXT_PUBLIC_APP_API_URL=http://localhost:8080

# Firebase Configuration
NEXT_PUBLIC_APP_FIREBASE_APP_API_KEY=
NEXT_PUBLIC_APP_FIREBASE_APP_AUTH_DOMAIN=
NEXT_PUBLIC_APP_FIREBASE_APP_PROJECT_ID=
NEXT_PUBLIC_APP_FIREBASE_APP_STORAGE_BUCKET=
NEXT_PUBLIC_APP_FIREBASE_APP_MESSAGE_SENDER_ID=
NEXT_PUBLIC_APP_FIREBASE_APP_APP_ID=
NEXT_PUBLIC_APP_FIREBASE_APP_MEASUREMENT_ID=
```

---

# 🛠️ Admin Dashboard (`admin/.env.local`)

```
NEXT_PUBLIC_APP_API_URL=http://localhost:8080

# Firebase Configuration
NEXT_PUBLIC_APP_FIREBASE_APP_API_KEY=
NEXT_PUBLIC_APP_FIREBASE_APP_AUTH_DOMAIN=
NEXT_PUBLIC_APP_FIREBASE_APP_PROJECT_ID=
NEXT_PUBLIC_APP_FIREBASE_APP_STORAGE_BUCKET=
NEXT_PUBLIC_APP_FIREBASE_APP_MESSAGE_SENDER_ID=
NEXT_PUBLIC_APP_FIREBASE_APP_APP_ID=
NEXT_PUBLIC_APP_FIREBASE_APP_MEASUREMENT_ID=
```

---

# 🚨 Security Rules You Must Follow

* **Never push `.env` files** to GitHub
* Rotate secrets immediately if exposed
* Use **different credentials** for development and production
* Store production secrets in:

  * Vercel Environment Variables
  * Render / Railway Secrets
  * MongoDB Atlas configuration

Ignoring this will eventually lead to **credential abuse or data compromise**.

---

# ✨ Core Features

### Customer Side

* Browse and filter products
* Add to cart and checkout
* Secure login and signup
* Responsive shopping experience

### Admin Side

* Manage products, orders, and users
* View analytics dashboard
* Upload product images to Cloudinary

### Backend

* JWT-based protected routes
* MongoDB data persistence
* File uploads and email services

---

# 🧠 Architecture Notes

This project follows a **three-tier architecture**:

* **Presentation Layer** → Next.js (client + admin)
* **Application Layer** → Express API
* **Data Layer** → MongoDB

This separation improves **scalability, maintainability, and deployment flexibility**.

---

# 📈 Future Improvements

To reach **true production/SaaS level**, the following are still needed:

* Payment gateway integration (Stripe or Razorpay)
* Role-based access control (RBAC)
* Redis caching layer
* Unit and integration testing
* Dockerized deployment
* CI/CD pipeline and monitoring

Without these, the project is a **strong portfolio system**, but **not fully production-hardened**.

---

# 🧑‍💻 Author

**Amit Kumar**

If you're serious about becoming a strong full-stack engineer, keep iterating, scaling, and hardening this project.

---

# 📜 License

MIT License
