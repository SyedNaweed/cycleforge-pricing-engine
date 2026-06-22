# 🚴 CycleForge Pricing Engine

> A full-stack bicycle configuration and pricing platform developed for the Hero Cycles Engineering Assignment.

---

## Problem Statement

Hero Cycles manages thousands of bicycle configurations with frequently changing component costs. Traditional spreadsheet-based pricing workflows are difficult to maintain, error-prone, and inefficient when component prices change.

CycleForge solves this problem by providing a centralized pricing engine that enables sales teams to:

* Manage bicycle components
* Build custom cycle configurations
* Generate real-time pricing
* View component-wise cost breakdowns
* Save and reuse configurations

---

## Solution Overview

CycleForge is a full-stack web application that allows users to dynamically configure bicycles using modular components such as frames, tyres, gear sets, brakes, seats, and handlebars.

The system automatically calculates pricing based on selected components and stores configurations in MongoDB Atlas for future access.

---

## Key Features

### Component Management

* Create Parts
* View Parts
* Update Parts
* Delete Parts

### Configuration Management

* Save Configurations
* Load Saved Configurations
* Delete Configurations
* Persistent Cloud Storage

### Pricing Engine

* Real-Time Price Calculation
* Dynamic Price Updates
* Component-Wise Cost Breakdown
* Instant Total Cost Generation

### Dashboard

* Total Saved Configurations
* Current Build Cost
* Configuration History

---

## Tech Stack

### Frontend

* React
* Vite
* Axios
* CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB Atlas
* Mongoose

---

## System Architecture

```text
┌─────────────────┐
│ React Frontend  │
└────────┬────────┘
         │ REST API
         ▼
┌─────────────────┐
│ Express Backend │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ MongoDB Atlas   │
└─────────────────┘
```

---

## API Endpoints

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

## Screenshots

### Application Dashboard

<img width="1917" height="992" alt="Dashboard" src="https://github.com/user-attachments/assets/245236a4-cf9f-4fb5-9dfd-ac1ce2eafc74" />

### Configuration Builder

<img width="1814" height="896" alt="Builder" src="https://github.com/user-attachments/assets/06157b83-9f7e-4c88-b6aa-13bc1c28855f" />

### Price Breakdown

<img width="1370" height="927" alt="Pricing" src="https://github.com/user-attachments/assets/a44e7604-6556-4887-9e55-4ce8f20142a1" />

### Saved Configurations

<img width="955" height="364" alt="Saved Configurations" src="https://github.com/user-attachments/assets/b7ce14a6-8d98-4f3b-b31c-dfad003c379a" />

---

## Installation

### Clone Repository

```bash
git clone https://github.com/SyedNaweed/cycleforge-pricing-engine.git
cd cycleforge-pricing-engine
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on:

```text
http://localhost:5000
```

### Frontend Setup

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

## Environment Variables

Create a `.env` file inside the backend directory:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

---

## Design Decisions

### MongoDB Atlas

Chosen for flexible schema management and cloud-hosted persistence.

### React

Used to provide a responsive, component-based user interface with dynamic updates.

### Express.js

Provides lightweight REST APIs for configuration and component management.

---

## Future Enhancements

* Authentication & Role-Based Access Control
* Historical Price Tracking
* PDF Quotation Generation
* Inventory Integration
* Analytics Dashboard
* Export Reports (CSV/PDF)

---

## Assignment Requirements Covered

* Interactive Backend
* Interactive Frontend UI
* Pricing Engine
* Component Management
* Configuration Management
* MongoDB Atlas Integration
* REST API Architecture
* Persistent Storage
* Dynamic Pricing Logic

---

## Author

**Syed Naweed S N**

B.Tech Information Technology
VIT Vellore

---

## License

Developed for the Hero Cycles Engineering Assignment and intended for educational and evaluation purposes.
