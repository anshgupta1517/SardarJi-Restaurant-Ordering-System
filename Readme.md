# 🍽️ Sardar Ji Restaurant Ordering & Admin Management System

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MySQL](https://img.shields.io/badge/Database-MySQL-orange?logo=mysql)
![JWT](https://img.shields.io/badge/Auth-JWT-red)
![License](https://img.shields.io/badge/License-MIT-blue)

A modern **Full Stack Restaurant Ordering & Admin Management System** built using **React.js**, **Node.js**, **Express.js**, and **MySQL**. The application provides restaurant administrators with a secure dashboard to manage menu items, monitor customer orders, and analyze restaurant performance. The backend is designed to support **WhatsApp Business API** integration for automated order notifications.

---

# 📸 Screenshots

> Add screenshots after completing the UI.

## Login Page

![Login](assests/login.png)

---

## Dashboard

![Dashboard](assests/dashboard.png)

---

## Menu Management

![Menu](assests/menu.png)

---

## Orders Management

*(Add Screenshot Here)*

---

# ✨ Features

## Admin Authentication

* Secure Login
* JWT Authentication
* Protected Routes
* Session Management

## Dashboard

* Total Orders
* Revenue Overview
* Customer Statistics
* Analytics Dashboard

## Menu Management

* Add Menu Items
* View Menu
* Edit Menu
* Delete Menu
* Category Management

## Orders

* View Orders
* Update Order Status
* Order Tracking
* Customer Details

## WhatsApp Integration (Architecture Ready)

* WhatsApp Business Cloud API Support
* Order Confirmation
* Customer Notifications
* Automated Messaging

---

# 🛠 Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* Vite

## Backend

* Node.js
* Express.js
* JWT Authentication
* REST API

## Database

* MySQL

## Tools

* VS Code
* Git
* GitHub
* Thunder Client

---

# 📂 Project Structure

```text
FOODorderingSYSTEM
│
├── backend
│   ├── controllers
│   ├── middleware
│   ├── routes
│   ├── services
│   ├── db.js
│   ├── schema.sql
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/SardarJi-Restaurant-Ordering-System.git
```

## Backend

```bash
cd backend

npm install

node server.js
```

Runs on:

```text
http://localhost:5000
```

## Frontend

```bash
cd frontend

npm install

npm run dev
```

Runs on:

```text
http://localhost:5173
```

---

# 🗄 Database Setup

Create Database

```sql
CREATE DATABASE sardarji_restaurant;
```

Import

```text
schema.sql
```

Configure your `.env` file.

---

# 🔐 Environment Variables

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_PASSWORD
DB_NAME=sardarji_restaurant

JWT_SECRET=your_secret_key

WHATSAPP_TOKEN=YOUR_TOKEN
PHONE_NUMBER_ID=YOUR_PHONE_ID
VERIFY_TOKEN=YOUR_VERIFY_TOKEN
```

---

# 📡 REST APIs

## Authentication

```http
POST /api/auth/login
```

## Menu

```http
GET /api/menu

POST /api/menu

PUT /api/menu/:id

DELETE /api/menu/:id
```

## Orders

```http
GET /api/orders

POST /api/orders

PUT /api/orders/:id
```

## Dashboard

```http
GET /api/dashboard/stats
```

---

# 🎯 Future Improvements

* WhatsApp Business Cloud API Integration
* Online Payment Gateway
* QR Code Menu
* Customer Website
* Inventory Management
* Sales Reports
* Charts & Analytics
* Responsive Admin Dashboard
* Dark / Light Theme
* Email Notifications

---

# 📚 Learning Outcomes

* Built a complete Full Stack Application.
* Designed RESTful APIs using Express.js.
* Implemented JWT Authentication.
* Connected React Frontend with Node.js Backend.
* Managed relational data using MySQL.
* Developed a responsive admin dashboard.
* Followed MVC architecture for backend organization.

---

# 👨‍💻 Author

**LavdhAnsh Gupta**

B.Tech Computer Science Engineering

Graphic Era (Deemed to be University)

GitHub: https://github.com/anshgupta1517

LinkedIn: https://linkedin.com/in/lavdhansh-gupta

---

## ⭐ If you like this project, consider giving it a Star on GitHub.
