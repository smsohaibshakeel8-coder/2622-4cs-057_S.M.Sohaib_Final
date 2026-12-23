# Student Task Tracker

A full-stack CRUD web application for managing student tasks.
Web Technologies Lab, Final Term (BS CS, Fall 2026), Option A.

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
