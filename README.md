# MoneyMate – Personal Finance Tracker

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A modern **Personal Finance Tracker** built with the MERN stack to manage your income and expenses with full CRUD functionality.  

---

## 🚀 Project Objective

Build a secure and functional personal finance tracker that allows users to create, view, edit, and delete transactions. This includes OTP-based authentication, email verification, and JWT-protected routes.

---

## 🔥 Features

- **Authentication & Security**
  - OTP-based login/signup
  - Email verification via Resend
  - JWT-protected routes for security
  - CORS configured properly
- **Transaction Management**
  - Create, Read, Update, Delete (CRUD)
  - Dynamic category selection with typeahead
- **Frontend**
  - React + TypeScript
  - Redux Toolkit for state management
  - React Router v7 for routing
  - Custom CSS + Tailwind for styling
- **Responsive & Clean UI**
  - Intuitive and user-friendly interface
  - Toast notifications for actions (create, delete, update)
- **Backend**
  - Node.js + Express + MongoDB
  - REST API for all CRUD operations
  - Secure cookie handling

---

## 🛠 Tech Stack

| Frontend | Backend | Database | Libraries / Tools |
|----------|---------|----------|-----------------|
| React + TypeScript | Node.js + Express | MongoDB | Redux Toolkit, Axios, React Hot Toast, React Icons, Tailwind CSS |
| Vite | JWT Authentication | Mongoose ODM | Resend (Email), otp-generator, bcrypt, cookie-parser, cors, dotenv |

---

## 🌐 Live Deployment

- **Frontend:** [https://moneymateassignment13925.netlify.app](https://moneymateassignment13925.netlify.app)  
- **Backend API:** [https://moneymate-l8rz.onrender.com/api/v1](https://moneymate-l8rz.onrender.com/api/v1)  

---

## 📂 Folder Structure (Highlights)

### Backend (/)
```text
backend/
├── src/
│   ├── controllers/     # Route handlers / business logic
│   ├── db/              # Database connection
│   ├── middlewares/     # Custom middlewares (auth, error handling, etc.)
│   ├── models/          # Mongoose models
│   ├── routes/          # Express routes
│   ├── utils/           # Helper functions & utilities
│   ├── app.ts           # Express app configuration
│   ├── constants.ts     # Application constants
│   └── server.ts        # Server entry point
├── .env                 # Environment variables
├── package.json         # Backend dependencies & scripts
├── tsconfig.json        # TypeScript configuration
└── README.md

frontend/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images, icons, static files
│   ├── components/      # Reusable UI components
│   ├── pages/           # Application pages
│   ├── routes/          # Frontend routing
│   ├── store/           # Redux store & slices
│   ├── App.tsx          # Root component
│   ├── main.tsx         # React entry point
│   ├── App.css          # Global styles
│   ├── index.css        # Tailwind / base CSS
│   └── vite-env.d.ts    # Vite environment types
├── .env                 # Environment variables
├── index.html           # Main HTML file
├── package.json         # Frontend dependencies & scripts
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite configuration
└── README.md