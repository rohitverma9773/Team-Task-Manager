# Team Task Manager

A full-stack MERN application for managing team projects and tasks with authentication and role-based access control.

---

# 🚀 Features

- User Authentication (Signup/Login)
- JWT Authentication
- Role-Based Access (Admin / Member)
- Create & Manage Projects
- Create & Assign Tasks
- Task Status Tracking
- Dashboard with Task Statistics
- Responsive UI using Tailwind CSS
- REST API Integration
- MongoDB Database

---

# 🛠 Tech Stack

## Frontend
- React.js
- React Router DOM
- Axios
- Tailwind CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

---

# 📁 Project Structure

## Backend
backend/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── server.js
└── package.json

---

## Frontend
frontend/
│
├── src/
│   ├── pages/
│   ├── components/
│   ├── App.js
│   └── index.css
│
└── package.json

---

# ⚙️ Installation

## Clone Repository

git clone <repository-url>

---

# Backend Setup

cd backend

npm install

---

## Create .env File

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/teamtaskmanager
JWT_SECRET=mysecretkey

---

## Run Backend

npm run dev

Backend runs on:
http://localhost:5000

---

# Frontend Setup

cd frontend

npm install

---

# Install Tailwind CSS

npm install -D tailwindcss postcss autoprefixer

npx tailwindcss init -p

---

# Configure Tailwind

## tailwind.config.js

module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

---

## src/index.css

@tailwind base;
@tailwind components;
@tailwind utilities;

---

# Run Frontend

npm start

Frontend runs on:
http://localhost:3000

---

# 🔐 Authentication APIs

## Signup

POST /api/auth/signup

### Request Body

{
  "name": "Rohit",
  "email": "rohit@gmail.com",
  "password": "123456",
  "role": "admin"
}

---

## Login

POST /api/auth/login

### Request Body

{
  "email": "rohit@gmail.com",
  "password": "123456"
}

---

# 📦 Project APIs

## Create Project

POST /api/projects

---

## Get Projects

GET /api/projects

---

# ✅ Task APIs

## Create Task

POST /api/tasks

---

## Get Tasks

GET /api/tasks

---

## Update Task

PUT /api/tasks/:id

---

# 👥 Roles

## Admin
- Create Projects
- Create Tasks
- Assign Tasks
- Manage Team

## Member
- View Tasks
- Update Task Status

---

# 🎨 UI Features

- Modern Tailwind CSS Design
- Responsive Layout
- Dashboard Cards
- Task Status Badges
- Login & Signup Authentication Pages

---

# 🔒 Security

- Password Hashing using bcryptjs
- JWT Authentication
- Protected Routes
- Role-Based Access Control

---

# 📸 Future Improvements

- Drag & Drop Kanban Board
- Real-time Notifications
- File Uploads
- Comments System
- Dark Mode
- Team Chat

---

# 👨‍💻 Author

Developed using MERN Stack Technology.
