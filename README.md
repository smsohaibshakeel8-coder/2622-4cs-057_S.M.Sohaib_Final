# Student Task Tracker

A full-stack CRUD web application for managing student tasks.
Web Technologies Lab, Final Term (BS CS, Fall 2026), Option A.

## Live Links

- **App:** https://student-task-tracker-beta.vercel.app
- **API:** https://student-task-tracker-api-beta.vercel.app
- **API tasks endpoint:** https://student-task-tracker-api-beta.vercel.app/api/tasks

## Features

- Add, edit and delete tasks, with a confirmation before deleting
- One-click toggle between Pending and Done
- Counter showing the total pending tasks
- Filter by status and search by title or description
- Validation in the browser and on the server
- Loading and error messages, and a layout that works on phones

## Architecture

React frontend -> Express REST API -> Supabase (PostgreSQL)

The frontend only calls the Express API. Only the backend connects to Supabase.

| Part | Technology |
| --- | --- |
| Frontend | React (Vite), Tailwind CSS |
| Backend | Node.js, Express, cors, dotenv, @supabase/supabase-js |
| Database | Supabase (PostgreSQL) |
| Hosting | Vercel, as two projects from this repository |

## Run Locally

You need Node.js 22 or newer and a Supabase project.

### 1. Database

Run `backend/schema.sql` in the Supabase SQL Editor.

### 2. Backend

1. In `backend/`, copy `.env.example` to `.env` and fill in the values.
2. Run:

```bash
cd backend
npm install
npm run dev
```

The API runs at http://localhost:5000.

### 3. Frontend

1. In `frontend/`, copy `.env.example` to `.env`.
2. In a second terminal, run:

```bash
cd frontend
npm install
npm run dev
```

The app runs at http://localhost:5173.

## Environment Variables

| File | Variable | Purpose |
| --- | --- | --- |
| `backend/.env` | `PORT` | API port, 5000 by default |
| `backend/.env` | `SUPABASE_URL` | Supabase project URL |
| `backend/.env` | `SUPABASE_KEY` | Supabase secret key, used only by the backend |
| `backend/.env` | `FRONTEND_URL` | Allowed frontend origin, or `*` during development |
| `frontend/.env` | `VITE_API_URL` | Backend API URL |

`.env` files are ignored by Git and must never be committed.

## API Endpoints

| Method | Endpoint | Success | Errors |
| --- | --- | --- | --- |
| GET | `/` | 200, health check | |
| GET | `/api/tasks` | 200 | 500 |
| GET | `/api/tasks/:id` | 200 | 404, 500 |
| POST | `/api/tasks` | 201 | 400, 500 |
| PUT / PATCH | `/api/tasks/:id` | 200 | 400, 404, 500 |
| DELETE | `/api/tasks/:id` | 200 | 404, 500 |

Example request body:

```json
{
  "title": "Submit web lab project",
  "description": "Final term full-stack app",
  "priority": "High",
  "due_date": "2026-12-30",
  "status": "Pending"
}
```

Only `title` is required. Every error is JSON, for example `{ "message": "Title is required" }`.

## Test the API

Import `backend/postman_collection.json` into Postman and run the requests in order.
The first request saves the new task's ID for the later ones.

To test the live API, change the collection's `baseUrl` variable to the live API URL.

## Deployment

The backend and frontend are two separate Vercel projects that import this same repository.

### Backend

1. In Vercel, import the repository and set **Root Directory** to `backend`.
2. Set **Framework Preset** to Express.
3. Add `SUPABASE_URL`, `SUPABASE_KEY` and `FRONTEND_URL` as environment variables.
4. Deploy, then open the URL. It should return `{ "message": "Student Task Tracker API is running" }`.

### Frontend

1. Import the repository again and set **Root Directory** to `frontend`.
2. Set **Framework Preset** to Vite.
3. Add `VITE_API_URL` with the live backend URL, without a trailing slash.
4. Deploy.

Redeploy a project after changing its environment variables. Vercel redeploys both projects
whenever a commit is pushed to `master`.
