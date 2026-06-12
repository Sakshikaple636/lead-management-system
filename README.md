# Mini Lead Management System

## Project Overview

This project is a Mini Lead Management System developed as part of the Waanee AI technical assessment.

The system allows managers to create and assign leads to agents with role-based authentication and lead management functionality.

## Tech Stack

### Backend

* Node.js
* Express.js
* PostgreSQL
* JWT Authentication
* bcryptjs
* dotenv

### Frontend

* React.js
* Bootstrap
* Axios
* React Router DOM

## Features

### Authentication

* User Registration
* User Login
* JWT Authentication
* Role-based Authorization
* Password Hashing

### Lead Management

* Create Lead
* Update Lead
* Delete Lead
* View Lead Details
* List All Leads
* Search Leads

### Auto Assignment

* Round Robin Lead Assignment Logic

### Activity Logs

* Lead Created
* Lead Updated

### Third Party API Integration

* Random User API Integration

## Folder Structure

lead-management-system/
├── backend/
├── frontend/
├── README.md

## Database Setup

1. Install PostgreSQL
2. Create database:

lead_management_db

3. Run SQL schema in PostgreSQL query tool.

## Environment Variables

Create `.env` file inside backend:

PORT=5000

DB_USER=postgres
DB_HOST=localhost
DB_NAME=lead_management_db
DB_PASSWORD=your_password
DB_PORT=5432

JWT_SECRET=mysecretkey

## Backend Setup

Navigate to backend:

npm install

Run backend:

npm run dev

Backend runs on:

http://localhost:5000

## Frontend Setup

Navigate to frontend:

npm install

Run frontend:

npm start

Frontend runs on:

http://localhost:3000

## API Endpoints

### Authentication APIs

POST /api/auth/register

POST /api/auth/login

### Lead APIs

POST /api/leads

GET /api/leads

GET /api/leads/:id

PUT /api/leads/:id

DELETE /api/leads/:id

## Assumptions Made

* Round Robin used for assignment.
* Only authenticated users can access leads.
* PostgreSQL used as relational database.

## Tradeoffs Considered

* Bootstrap used for faster UI development.
* Simple architecture preferred for maintainability and submission timeline.
