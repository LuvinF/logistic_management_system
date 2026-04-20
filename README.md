# 📦 Logistics Management System

A modern, production-ready web application for managing courier services and shipment tracking.

## ✨ Features

- **User Authentication** - Secure login/registration with JWT
- **Shipment Booking** - Easy shipment creation with tracking numbers
- **Real-time Tracking** - Track packages with live status updates
- **Admin Dashboard** - Manage shipments, users, and complaints
- **Contact Management** - Save and manage recipient contacts
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Status Timeline** - Visual tracking of shipment journey
- **Complaint System** - Report and manage delivery issues

## 🛠️ Tech Stack

### Frontend
- React 18
- Tailwind CSS
- React Router v6
- Axios
- React Icons
- Vite

### Backend
- Node.js
- Express.js
- MySQL 8.0+
- JWT Authentication
- bcryptjs (Password Hashing)

### Database
- MySQL with proper relationships
- Indexing for performance
- Transaction support

🔒 Authentication
Uses JWT (JSON Web Tokens) for secure authentication. Token is stored in localStorage and sent with every API request.

📊 Database Schema
Tables:

users - Store user accounts (Admin & Customer)
contacts - Store recipient contacts
shipments - Store shipment details
shipment_status_timeline - Track shipment history
complaints - Store customer complaints

🐛 Troubleshooting
Database Connection Error
Ensure MySQL is running
Check credentials in .env
Verify database exists