# OralVis HealthCare 🦷

A full-stack healthcare application scaffold for **OralVis HealthCare**, built with **React (frontend)** and **Node.js + Express (backend)**.  
This project serves as a base to develop features like patient scans, reports, and appointment management.

---

## 🚀 Tech Stack

### Frontend
- React.js
- HTML5 / CSS3 / JavaScript
- Bootstrap / Tailwind (if used)

### Backend
- Node.js
- Express.js
- MongoDB (or any DB you connect later)

---

## 📂 Folder Structure

oralvis_fullstack_scaffold/
│── backend/ # Express backend (API, DB models, routes, controllers)
│── frontend/ # React frontend (components, pages, routes, styles)
│── package.json # Project metadata
│── README.md # Project documentation

```bash
git clone https://github.com/Laharivanaja/OralVisHealthCare.git
cd OralVisHealthCare


2. Install dependencies

For backend:
cd backend
npm install

For frontend:
cd frontend
npm install

3. Start development servers

Run backend:
cd backend
node server.js
By default, backend runs on http://localhost:5000
Run frontend:
cd frontend
npm start

API Endpoints (sample)

GET /scans → Fetch all scans

POST /scans → Upload a new scan

GET /scans/:id → Get details of a specific scan

Features (planned)

✅ Backend API with Express

✅ React frontend scaffold

🔲 Scan upload & management

🔲 Patient records

🔲 Authentication (login/signup)



