# Student Task Tracker

A full-stack CRUD web application for managing student tasks.
Web Technologies Lab, Final Term (BS CS, Fall 2026), Option A.

## Architecture

React frontend -> Express REST API -> Supabase (PostgreSQL)

The frontend only calls the Express API. Only the backend connects to Supabase.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS
- **Backend:** Node.js, Express, cors, dotenv, @supabase/supabase-js
- **Database:** Supabase (PostgreSQL)

## Project Structure

- `backend/` - Express REST API
- `backend/schema.sql` - SQL that creates the `tasks` table
- `frontend/` - React user interface

## Environment Variables

Copy `.env.example` to `.env` in both `backend/` and `frontend/`, then fill in the values.
Never commit `.env` files.

Setup, API and deployment steps are added as each part is completed.
