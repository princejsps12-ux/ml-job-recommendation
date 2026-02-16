# Job Recommendation Web Application

Full-stack job recommendation app with:

- **Frontend**: React (Vite) + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express + TypeScript + MongoDB
- **ML Service**: Python (FastAPI, scikit-learn, TF-IDF, cosine similarity)

The app lets users register, log in (JWT), upload a resume (PDF), extract text, and get job recommendations based on TF-IDF + cosine similarity as well as basic profile-based ranking. Jobs are stored in MongoDB and can be filtered by location, salary, and skills.

## Folder structure

```text
.
├─ backend/          # Node.js + Express + TypeScript API
├─ frontend/         # React + Vite + Tailwind SPA
└─ ml/               # Python FastAPI ML microservice
```

### Backend (`backend/`)

- `src/app.ts` – Express app, middleware, routes, centralized error handling
- `src/server.ts` – Server bootstrap & MongoDB connection
- `src/config/env.ts` – Environment variable loading
- `src/config/db.ts` – Mongoose connection
- `src/models` – Mongoose models (`User`, `Job`, `Application`, `SavedJob`)
- `src/routes` – REST routes (`auth`, `jobs`, `upload`, `recommendations`)
- `src/controllers` – Controllers for auth, jobs, resume upload, recommendations
- `src/middleware` – Auth (JWT), validation (Zod), error handler
- `src/utils` – API error, pagination, recommendation helper

### Frontend (`frontend/`)

- Vite + React + TypeScript SPA
- TailwindCSS for UI
- Pages: `Login`, `Register`, `Dashboard`
- Dashboard:
  - Filters (location, salary, skills)
  - Resume upload (PDF)
  - Job cards with optional ML match %

### ML Service (`ml/`)

- `service.py` – FastAPI service exposing `/recommend` using:
  - TF-IDF (`TfidfVectorizer`)
  - Cosine similarity (`cosine_similarity`)

## Prerequisites

- Node.js (>= 18)
- npm or yarn
- Python 3.10+
- MongoDB running locally (or a MongoDB Atlas URI)

## Environment variables

1. Copy `.env.example` to `.env` at the project root and adjust values:

```bash
cp .env.example .env
```

Important values:

- `MONGODB_URI` – your MongoDB connection string
- `JWT_SECRET` – strong secret for JWT signing
- `CLIENT_URL` – `http://localhost:5173`
- `PORT` – backend port (default `5000`)
- `UPLOAD_DIR` – folder for PDF uploads (default `uploads`)
- `PYTHON_ML_URL` – ML microservice URL (`http://localhost:8000/recommend`)
- `VITE_API_URL` – frontend->backend base URL (`http://localhost:5000`)

## Install dependencies

From the project root:

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

# Python ML service
cd ../ml
pip install -r requirements.txt
```

## Running the stack locally

Open three terminals and run:

### 1. Start MongoDB

Make sure MongoDB is running locally or update `MONGODB_URI` to a remote cluster.

### 2. Start the ML service (Python)

```bash
cd ml
uvicorn service:app --reload --host 0.0.0.0 --port 8000
```

ML service will run at: `http://localhost:8000`

### 3. Start the backend (Node.js)

```bash
cd backend
npm run dev
```

Backend will run at: `http://localhost:5000`

### 4. Start the frontend (Vite React)

```bash
cd frontend
npm run dev
```

Vite dev server will print a local URL (e.g. `http://localhost:5173`).

## Key API routes (REST)

Base URL: `http://localhost:5000/api`

- `POST /auth/register` – Register user (`name`, `email`, `password`)
- `POST /auth/login` – Login, returns JWT (`token`)
- `GET /jobs` – List jobs with filters: `location`, `minSalary`, `maxSalary`, `skills`, `search`
- `POST /jobs` – Create job (authenticated)
- `PUT /jobs/:id` – Update job (authenticated)
- `DELETE /jobs/:id` – Delete job (authenticated)
- `POST /upload/resume` – Upload resume (PDF), extract text
- `GET /recommendations/profile` – Recommendations from user profile
- `POST /recommendations/resume` – Recommendations from resume text (calls Python ML)

## Frontend URLs

- `http://localhost:5173` – Dashboard (protected)
- `http://localhost:5173/login` – Login
- `http://localhost:5173/register` – Register

## Backend & ML notes

- Backend serves uploaded PDFs from `/uploads`
- Resume extraction is done with `pdf-parse` in Node
- ML ranking uses TF-IDF + cosine similarity in Python

