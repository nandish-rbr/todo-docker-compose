# 📝 Todo App

A full-stack Todo application built with **React (frontend)**, **Node.js + Express (backend)**, and **PostgreSQL (database)**. The project is containerized with **Docker Compose** to orchestrate multiple services (frontend, backend, database).

---

## 📖 Description

This app allows users to:

- Register and login securely (JWT authentication)
- Add, view, and manage todos
- Store todos in a PostgreSQL database
- Run everything inside Docker containers for easy setup and portability

It demonstrates:
- A clean modular backend architecture (routes, models, DB connection)
- A modern React frontend UI with authentication and todo management

---

### 🏗️ Architecture Overview
<img width="866" height="139" alt="image" src="https://github.com/user-attachments/assets/cc4f9248-1ade-4670-965d-86aa98360e1b" />


### Frontend (React)
- Provides UI for login/register and todo management
- Communicates with backend via REST API calls
- Runs on port **3000** (mapped from container’s 5173)

### Backend (Node.js + Express)
- Exposes REST endpoints (`/register`, `/login`, `/todos`)
- Handles authentication with JWT
- Uses models to interact with PostgreSQL
- Runs on port **5000**

### Database (PostgreSQL)
- Stores users and todos
- Initialized with `init.sql` to create tables
- Runs on port **5432**

### Docker Compose
- Orchestrates all services
- Provides internal networking (backend connects to DB by service name)
- Maps ports to host for local development

---

## ⚙️ How It Works

1. **User registers**
   - Backend hashes password with `bcryptjs`
   - Stores in `users` table

2. **User logs in**
   - Backend verifies password
   - Issues JWT token

3. **User adds todo**
   - Frontend sends request with JWT
   - Backend validates token
   - Inserts into `todos` table

4. **User views todos**
   - Backend queries DB
   - Returns list to frontend
   - UI displays them

Docker Compose ensures all services run together with isolated networking.

---

## 🚀 Getting Started

### Prerequisites
- Docker
- Docker Compose

### Run the App 

bash
docker-compose up --build

Access the Services
- Frontend → http://localhost:3000
- Backend → http://localhost:5000
 (or 5001 if remapped)
- Database → localhost:5432


### 📂 Project Structure

todo-app/
├── backend/
│   ├── index.js          # Express app entry
│   ├── db.js             # Postgres connection
│   ├── routes/           # Auth & Todo routes
│   ├── models/           # DB queries
│   └── package.json
├── frontend/
│   ├── src/              # React components
│   ├── package.json
├── db/
│   └── init.sql          # Schema (users, todos)
└── docker-compose.yml


### 🔒 Authentication Flow
    Register/Login → JWT issued.
    JWT stored in localStorage (frontend).
    Protected routes (/todos) require Authorization: Bearer <token>.
    Middleware validates token before allowing DB operations.

### ✅ Features
    Modular backend code (routes, models, DB).
    Secure authentication with JWT.
    Responsive React UI with TailwindCSS.
    Containerized with Docker Compose.
    Easy setup: docker-compose up --build.
