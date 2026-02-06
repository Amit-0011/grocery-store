# 🛒 Full Stack Grocery eCommerce Platform

A modern **full-stack grocery eCommerce application** built with **Next.js, React, Node.js, Express, and MongoDB**, featuring a complete **customer storefront** and **admin dashboard** with secure authentication, product management, analytics, and order processing.

This project is designed with **scalability, performance, and real-world production architecture** in mind.

---

# 🚀 Tech Stack

## Frontend (Client Store)

* **Next.js 16 + React 19**
* **Material UI + Tailwind CSS**
* **Firebase Authentication**
* **Axios for API communication**
* **Swiper, Image Zoom, Range Slider, Phone Input**
* **Hot Toast notifications**

### Key Capabilities

* Product browsing & filtering
* Cart & checkout flow
* Authentication & user sessions
* Responsive modern UI
* Image zoom & interactive sliders

---

## Admin Dashboard

* **Next.js 16 + React 19**
* **Material UI + Tailwind**
* **Recharts for analytics**
* **Firebase auth + secure cookies**

### Admin Features

* Product CRUD management
* Category & inventory control
* Order tracking & updates
* Dashboard analytics & charts
* Secure admin authentication

---

## Backend Server

* **Node.js + Express 5**
* **MongoDB + Mongoose**
* **JWT Authentication**
* **Cloudinary image uploads**
* **Multer file handling**
* **Nodemailer email services**
* **Security middleware (Helmet, CORS, Cookies)**

### Backend Responsibilities

* REST API for products, users, orders
* Authentication & authorization
* Image storage & delivery
* Email notifications
* Secure session handling

---

# 📂 Project Structure

```
root/
│
├── admin/        # Admin dashboard (Next.js)
├── grocery-store/# Customer storefront (Next.js)
└── server/       # Express + MongoDB API
```

---

# ⚙️ Installation & Setup

## 1. Clone Repository

```
git clone <your-repo-url>
cd <repo-name>
```

## 2. Install Dependencies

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

Never commit real credentials to GitHub.
Always use `.env.local` or deployment secrets.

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

# 🛍️ Frontend Store (`grocery-store/.env`)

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

# 🛠️ Admin Dashboard (`admin/.env`)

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
* Use **different credentials** for dev and production
* Store production secrets in:

  * Vercel Environment Variables
  * Render / Railway Secrets
  * MongoDB Atlas config

If you ignore this, your app **will get abused** once public.

---

# 🧠 Pro Tip (Real-World Practice)

Serious production apps also include:

* `.env.example` file (no real secrets)
* Secret rotation policy
* Separate **dev / staging / prod** configs
* Backend validation for required env variables

Without these, the project is **portfolio-level**, not **production-grade**.


# ✨ Core Features

### Customer Side

* Browse products with filters
* Add to cart & checkout
* Secure login/signup
* Responsive UX

### Admin Side

* Manage products, orders, users
* View analytics dashboard
* Upload images to Cloudinary

### Backend

* JWT auth & protected routes
* MongoDB data models
* File uploads & email services

---

# 🧠 Architecture Notes

This is a **three-tier architecture**:

* **Presentation layer** → Next.js client & admin
* **Application layer** → Express API
* **Data layer** → MongoDB

Clean separation makes scaling, testing, and deployment easier.

---

# 📈 Future Improvements

Here’s the honest part — what’s *missing* if you want this to look truly professional:

* Payment gateway integration (Stripe/Razorpay)
* Role-based access control (RBAC)
* Server-side caching (Redis)
* Unit & integration tests
* Dockerized deployment
* CI/CD pipeline

Without these, it’s a **good portfolio project**, not a **production-ready SaaS**.

---

# 🧑‍💻 Author

Built by **[Your Name]**
If you’re serious about full-stack engineering, this project is a strong foundation — but only if you keep iterating and polishing it.

---

# 📜 License

MIT License
