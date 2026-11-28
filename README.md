# CivicPulse - AI-Powered Smart Civic Issue Detection & Resolution Platform

> **Tagline:** Every Issue Matters. Every Report Creates Impact.  
> **Event:** FLARE – Open Innovation Rapid Hackathon

---

## 🌟 Overview

CivicPulse is a full-stack, AI-powered civic issue detection, prioritization, and resolution platform. Citizens can photograph potholes, garbage accumulation, water leakages, broken streetlights, or drainage issues, and submit them with location coordinates. 

The platform utilizes **Gemini Vision AI** for automated visual classification and severity estimation, calculates a transparent **Civic Impact Score (0–100)** for objective prioritization, identifies **geospatial duplicates** within customizable radiuses, and provides **municipal administrators** with an interactive workflow to track, manage, and verify resolutions with before-and-after evidence.

---

## 🚀 Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React.js + Vite | Responsive Single Page Web Application |
| **Styling** | Tailwind CSS + Lucide Icons | SaaS Design System & UI components |
| **State & Router**| React Router DOM v6 + Context API | Routing & Authentication state management |
| **Maps** | Leaflet + OpenStreetMap | Interactive geospatial issue discovery & location pin picker |
| **Charts** | Recharts | Municipal analytics & status distribution visualizations |
| **Backend** | Java 17 + Spring Boot 3 | Modular REST API and Business Logic Layer |
| **Security** | Spring Security + JWT + BCrypt | Role-based authorization (CITIZEN & ADMIN) |
| **Persistence** | Spring Data JPA / Hibernate | Object-Relational Mapping & MySQL Data Access |
| **Database** | MySQL 8 (`civicpulse_db`) | Persistent application database |
| **AI Integration** | Gemini Vision API | Automated visual category & severity detection with deterministic fallback |
| **Storage** | Cloudinary / Local Disk Fallback | Multipart photo uploads for issue reports & resolution proof |

---

## 📐 Architecture & Key Workflows

```text
CITIZEN / ADMIN
      │
REACT + VITE FRONTEND (Port 5173)
      │ Axios REST API calls with JWT Header
SPRING BOOT BACKEND (Port 8080)
 ├── Security & Auth (JWT + BCrypt)
 ├── Issue Management Engine
 ├── AI Analysis Service (Gemini Vision + Fallback)
 ├── Civic Impact Score Engine
 ├── Duplicate Detection Service (Haversine Formula)
 └── Image Storage & Analytics Services
      │
SPRING DATA JPA / HIBERNATE
      │
MYSQL DATABASE (civicpulse_db)
```

### 1. Civic Impact Score Formula
$$\text{Impact Score} = (0.35 \times \text{Severity}) + (0.30 \times \text{Urgency}) + (0.20 \times \text{Public Impact}) + (0.15 \times \text{Community Score})$$

- **Priority Boundaries:**  
  - `HIGH`: 80.0 – 100.0 (Red Map Pin)  
  - `MEDIUM`: 50.0 – 79.9 (Orange Map Pin)  
  - `LOW`: 0.0 – 49.9 (Green Map Pin)

### 2. Status Lifecycle Timeline
`REPORTED` $\rightarrow$ `UNDER_REVIEW` $\rightarrow$ `IN_PROGRESS` $\rightarrow$ `RESOLVED` (or `REJECTED`)

---

## 🔑 Demonstration Accounts

| Role | Email | Password | Access Rights |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@civicpulse.org` | `admin123` | Full Admin Dashboard, Issue Status Update, AI Correction, Duplicate Flagging, Analytics |
| **Citizen** | `citizen@civicpulse.org` | `citizen123` | Report Issues, AI Image Analysis, My Reports, Community Voting, Public Map |

---

## 🛠️ How to Run locally

### Prerequisites
- **Java JDK 17+**
- **Node.js v18+ & npm**
- **MySQL Server 8.0** running on port `3306` with database `civicpulse_db` (auto-created if missing)

---

### Step 1: Start Spring Boot Backend

```bash
cd E:\civic_pulse\backend
mvn spring-boot:run
```

*The backend server starts on `http://localhost:8080` and auto-seeds initial demonstration issues.*

---

### Step 2: Start React Frontend

```bash
cd E:\civic_pulse\frontend
npm run dev
```

*The frontend starts on `http://localhost:5173`.*

---

## 🌐 API Specification Highlights

| Method | Endpoint | Purpose | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register citizen account | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT | Public |
| `GET` | `/api/issues` | List all public issues | Public |
| `POST` | `/api/issues` | Create new issue report | Authenticated |
| `POST` | `/api/issues/{id}/vote` | Support issue (1 vote per user) | Authenticated |
| `POST` | `/api/ai/analyze` | AI Image analysis | Public / Auth |
| `GET` | `/api/admin/dashboard` | Admin KPI statistics | ADMIN |
| `PATCH`| `/api/admin/issues/{id}/status` | Change status + add audit remarks | ADMIN |
| `GET` | `/api/admin/duplicates` | Search potential duplicates by radius | ADMIN |
| `GET` | `/api/admin/analytics` | Database metrics & distribution | ADMIN |

---

## ☁️ Deployment Guide (Vercel & Render)

### 1. Deploy Frontend on Vercel
1. Push your project repository to GitHub (`git push origin main`).
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Set **Root Directory** to `frontend`.
5. Framework Preset: **Vite**.
6. Click **Deploy**.

### 2. Deploy Backend on Render / Railway
1. Go to [Render](https://render.com) and click **"New Web Service"**.
2. Connect your GitHub repository.
3. Select **Docker** environment (or Maven Java 17).
4. Build command: `mvn clean package -DskipTests`
5. Start command: `java -jar target/civicpulse-backend-1.0.0.jar`
6. Click **Deploy Web Service**.
7. Update `frontend/vercel.json` destination URL with your deployed Render URL.

---

## 📄 License & Hackathon Notice

Developed for **FLARE – Open Innovation Rapid Hackathon 2026**.
All code is structured according to the FLARE product specification document.
