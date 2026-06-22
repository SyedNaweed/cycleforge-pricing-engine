````md
# 🚴 CycleForge Pricing Engine

A full-stack pricing engine developed as part of the **Hero Cycles Engineering Assignment**.

## Overview

CycleForge enables sales teams to create bicycle configurations, manage component pricing, and instantly generate accurate pricing breakdowns.

The application eliminates spreadsheet-based pricing workflows and provides a centralized platform for configuring bicycle builds and calculating prices in real time.

---

## ✨ Features

### Parts Management

- ✅ Create Parts
- ✅ View Parts
- ✅ Update Parts
- ✅ Delete Parts

### Configuration Management

- ✅ Save Configurations
- ✅ Load Configurations
- ✅ Delete Configurations
- ✅ Persistent Storage with MongoDB Atlas

### Pricing Engine

- ✅ Real-Time Price Calculation
- ✅ Component-Wise Price Breakdown
- ✅ Dynamic Total Pricing

### Dashboard

- ✅ Total Saved Configurations
- ✅ Current Build Price Overview
- ✅ Quick Access to Saved Builds

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- Axios
- CSS

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

---

## 🏗️ Architecture

```text
Frontend (React)
        │
        ▼
REST API (Express.js)
        │
        ▼
MongoDB Atlas
```

---

## 📡 API Endpoints

### Parts

| Method | Endpoint         |
| ------ | ---------------- |
| GET    | `/api/parts`     |
| POST   | `/api/parts`     |
| PUT    | `/api/parts/:id` |
| DELETE | `/api/parts/:id` |

### Configurations

| Method | Endpoint                  |
| ------ | ------------------------- |
| GET    | `/api/configurations`     |
| POST   | `/api/configurations`     |
| DELETE | `/api/configurations/:id` |

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/CycleForge-Pricing-Engine.git
cd CycleForge-Pricing-Engine
```

### 2. Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

Create a `.env` file inside the `backend` folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

---

## 📸 Screenshots

Place screenshots inside:

```text
docs/screenshots/
```

Suggested screenshots:

- Dashboard
- Configuration Builder
- Saved Configurations
- Pricing Breakdown

---

## 📈 Future Improvements

- Authentication & Role-Based Access Control
- Historical Price Tracking
- PDF Quotation Generation
- Analytics Dashboard
- Export Reports (CSV/PDF)
- Inventory Integration

---

## ✅ Assignment Requirements Covered

- Interactive Backend
- Interactive Frontend UI
- Pricing Engine Logic
- Component Management
- Configuration Management
- Real-Time Price Calculation
- MongoDB Atlas Integration
- REST API Architecture
- Persistent Data Storage

---

## 👨‍💻 Author

**Syed Naweed S N**

B.Tech Information Technology  
VIT Vellore

---

## 📄 License

This project was developed for the Hero Cycles Engineering Assignment and is intended for educational and evaluation purposes.
````
