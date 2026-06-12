# Architecture Explanation

# 1. Project Overview

The Mini Lead Management System is a full-stack web application developed for managing leads and assigning them to agents automatically.

The system provides secure authentication, lead tracking, role-based authorization, and round-robin lead assignment.

---

# 2. System Architecture

The project follows a 3-layer architecture:

### Frontend Layer

Technology Used:

* React.js
* Bootstrap
* Axios
* React Router DOM

Responsibilities:

* User Login
* Dashboard UI
* Lead Management Screens
* API communication

---

### Backend Layer

Technology Used:

* Node.js
* Express.js
* JWT Authentication

Responsibilities:

* Authentication
* Authorization
* Business Logic
* Lead CRUD APIs
* Auto Assignment Logic
* Third-party API integration

---

### Database Layer

Technology Used:

* PostgreSQL

Responsibilities:

* Store Users
* Store Leads
* Store Activity Logs
* Track Lead Assignment

---

# 3. Authentication Flow

1. User logs in.
2. Backend validates credentials.
3. JWT token generated.
4. Token stored in localStorage.
5. Protected APIs accessed using Authorization header.

---

# 4. Lead Assignment Logic

The project uses Round Robin Assignment.

Flow:

1. Fetch all agents.
2. Identify last assigned agent.
3. Assign next available agent.
4. Update assignment tracker.

This ensures equal lead distribution.

---

# 5. Database Design

Tables Used:

* users
* leads
* activity_logs
* assignment_tracker

Relationships:

* One User → Many Leads
* One Lead → Many Activity Logs

---

# 6. Third Party API Integration

Random User API was integrated.

Purpose:

* Enrich lead information with additional suggested contact details.

---

# 7. Security Measures

* JWT Authentication
* Password Hashing using bcrypt
* Protected Routes
* Role-based Access Control

---

# 8. Future Improvements

* Email Notifications
* Analytics Dashboard
* Advanced Filtering
* Pagination UI
* Deployment to Cloud
