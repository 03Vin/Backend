# 🚀 Scalable REST API with Authentication & RBAC

A full-stack scalable REST API built with **Node.js**, **Express**, and **MongoDB**, featuring **JWT Authentication**, **Role-Based Access Control (RBAC)**, API versioning, and a modern **React + Vite + TailwindCSS** frontend dashboard for testing and interaction.

## 📌 Project Overview

This project demonstrates a production-ready backend architecture with secure authentication, structured folder organization, middleware-based authorization, and complete API documentation using Swagger.

It also includes a lightweight frontend dashboard to interact with and test the APIs.

## 🛠 Tech Stack

### 🔹 Backend
- **Node.js**
- **Express.js**
- **MongoDB** (Mongoose)
- **JWT Authentication**
- **bcrypt** (Password Hashing)
- **Role-Based Access Middleware**
- **Swagger UI** (API Documentation)

### 🔹 Frontend
- **React** (Vite)
- **TailwindCSS**
- **Axios**

## 🔐 Core Features

### ✅ Authentication
- User Registration
- Secure Login
- Password hashing using bcrypt
- JWT-based authentication
- Token via Authorization Header (Bearer Token)

### ✅ Role-Based Access Control (RBAC)
- **user** role
- **admin** role
- Middleware-protected routes

### ✅ Task Management (CRUD)
- Create tasks
- Fetch tasks
- Protected routes

### ✅ API Documentation
- Interactive Swagger UI
- Available at: `/api-docs`

## 📂 Project Structure

```bash
root
│
├── client/        # React Frontend
│   ├── src/
│   └── ...
│
├── server/        # Express Backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── ...
│
└── README.md
```

## ⚙️ Installation & Setup

### 📋 Prerequisites
- **Node.js** (v14 or above recommended)
- **MongoDB** (Running locally on port 27017)

### 🔹 Backend Setup

1️⃣ Navigate to the server folder:
```bash
cd server
```

2️⃣ Install dependencies:
```bash
npm install
```

3️⃣ Start development server:
```bash
npm run dev
```

📍 **Backend runs on:** `http://localhost:5000`  
📘 **Swagger Documentation:** `http://localhost:5000/api-docs`

### 🔹 Frontend Setup

1️⃣ Navigate to the client folder:
```bash
cd client
```

2️⃣ Install dependencies:
```bash
npm install
```

3️⃣ Start development server:
```bash
npm run dev
```

📍 **Frontend runs on:** `http://localhost:5173`

## 📡 API Endpoints

### 🔐 Authentication
- `POST /api/auth/register` → Register new user
- `POST /api/auth/login` → Login user

### 📌 Tasks
- `GET /api/tasks` → Get all tasks (Protected)
- `POST /api/tasks` → Create task (Protected)

## 🧪 How to Test

1. Start backend server.
2. Start frontend client.
3. Open `http://localhost:5173`.
4. Register a new account.
5. Login and manage tasks.
6. Explore Swagger documentation at `http://localhost:5000/api-docs`.

## 🔒 Security Highlights
- Passwords hashed using bcrypt
- JWT-based authentication
- Middleware-based route protection
- Role-based authorization checks
- Structured error handling

## 📈 Scalability Considerations
- Modular folder structure
- Middleware-driven architecture
- Separation of concerns (Controller, Model, Routes)
- Easily extendable for additional entities

## 👨💻 Author
**Vinay Singh**  
B.Tech CSE
