# Scalable REST API & Frontend

This project is a scalable REST API with Authentication, Role-Based Access Control (RBAC), and a frontend Dashboard.

## Features

- **Backend**: Node.js, Express, MongoDB
- **Frontend**: React, Vite, TailwindCSS
- **Authentication**: JWT, bcrypt, httpOnly cookies (optional) / Authorization Header
- **RBAC**: User vs Admin roles
- **Documentation**: Swagger UI at `/api-docs`

## Setup & Running

### Prerequisites

- Node.js (v14+)
- MongoDB (Running locally on port 27017)

### Backend

1.  Navigate to `server`:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start server:
    ```bash
    npm run dev
    ```
    Server runs on `http://localhost:5000`.
    Swagger Docs: `http://localhost:5000/api-docs`

### Frontend

1.  Navigate to `client`:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start client:
    ```bash
    npm run dev
    ```
    Client runs on `http://localhost:5173`.

## API Endpoints

- `POST /api/auth/register`: Register
- `POST /api/auth/login`: Login
- `GET /api/tasks`: Get tasks
- `POST /api/tasks`: Create task

## Testing

1.  Open `http://localhost:5173`.
2.  Register a new account.
3.  Login and manage tasks.
4.  Check API docs at `http://localhost:5000/api-docs`.
