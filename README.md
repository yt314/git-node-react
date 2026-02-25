# 🛒 Full-Stack eCommerce App

![React](https://img.shields.io/badge/Frontend-React-blue)
![Redux](https://img.shields.io/badge/State-Redux_Toolkit-purple)
![Node](https://img.shields.io/badge/Backend-Node.js-green)
![Express](https://img.shields.io/badge/API-Express-black)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-darkgreen)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)

A full-stack eCommerce platform demonstrating secure authentication,
role-based authorization, scalable state management, and clean REST API architecture.

---

## 🌐 API Overview

Example endpoints:

- GET /api/products
- POST /api/auth/login
- POST /api/products (Admin only)
- GET /api/orders (Protected)

---

## ✨ Features

-   🔐 JWT Authentication (Login / Register)
-   👥 Role-based authorization (Admin / User)
-   🛍 Product CRUD (Admin only)
-   🛒 Shopping cart system
-   📦 Order management
-   🧠 Global state management using Redux Toolkit
-   🌐 RESTful API
-   🔒 Protected routes (Frontend & Backend)
-   🗄 MongoDB database integration

---

## 🏗 Architecture

Client → React SPA\
Server → REST API (Express)\
Database → MongoDB\
Authentication → JWT\
State Management → Redux Toolkit + RTK Query

---

## 🛠 Tech Stack

### Frontend

-   React
-   Redux Toolkit
-   RTK Query
-   React Router

### Backend

-   Node.js
-   Express
-   MongoDB
-   Mongoose
-   JWT
-   bcrypt
-   dotenv

---

## ⚙️ Local Installation

### 1️⃣ Clone

``` bash
git clone https://github.com/yt314/git-node-react.git
cd git-node-react
```

### 2️⃣ Setup Server

``` bash
cd server
npm install
```

Create `.env`:

    MONGO_URI=
    JWT_SECRET=
    PORT=5000

Run:

``` bash
npm run dev
```

---

### 3️⃣ Setup Client

``` bash
cd ../client
npm install
npm start
```

Frontend: http://localhost:3000\
Backend: http://localhost:5000

---

## 🔐 Authentication Flow

1.  User registers / logs in\
2.  Server returns JWT\
3.  Token stored client-side\
4.  Protected routes verified using middleware\
5.  Admin routes restricted by role

---

## 📂 Project Structure

    git-node-react/
    │
    ├── client/
    │   ├── src/
    │   │   ├── app/
    │   │   ├── features/
    │   │   ├── components/
    │   │   └── pages/
    │
    ├── server/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   ├── middleware/
    │   ├── config/
    │   └── public/
    │
    └── README.md

---

## 📸 Screenshots

### 🏠 Home – Hero Section
![Hero](screenshots/home-hero.png)

### 🛍 Product Listing – Grid View
![Product Grid](screenshots/product-grid.png)

### 🛠 Admin – Product Management
![Admin Dashboard](screenshots/admin-dashboard.png)

### 🔐 Authentication – Login
![Login](screenshots/login.png)

---

## 🧠 What This Project Demonstrates

- JWT-based authentication with role-based access control
- Clean separation of concerns (controllers, routes, middleware)
- Centralized API state management using RTK Query
- Secure password hashing with bcrypt
- Scalable project structure for full-stack applications

---

## 👩‍💻 Author

Yehudit Pollock
[GitHub](https://github.com/yt314)
[Email](mailto:y556780305@gmail.com)
