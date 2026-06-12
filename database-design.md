# Database Design

## Tables

### Users Table

| Column     | Type                |
| ---------- | ------------------- |
| id         | SERIAL PRIMARY KEY  |
| name       | VARCHAR(100)        |
| email      | VARCHAR(100) UNIQUE |
| password   | TEXT                |
| role       | VARCHAR(20)         |
| created_at | TIMESTAMP           |

### Leads Table

| Column      | Type                  |
| ----------- | --------------------- |
| id          | SERIAL PRIMARY KEY    |
| name        | VARCHAR(100)          |
| email       | VARCHAR(100)          |
| phone       | VARCHAR(20)           |
| source      | VARCHAR(50)           |
| status      | VARCHAR(50)           |
| assigned_to | INTEGER (FK users.id) |
| notes       | TEXT                  |
| created_at  | TIMESTAMP             |

### Activity Logs Table

| Column       | Type               |
| ------------ | ------------------ |
| id           | SERIAL PRIMARY KEY |
| lead_id      | INTEGER            |
| action       | VARCHAR(255)       |
| performed_by | INTEGER            |
| timestamp    | TIMESTAMP          |

### Assignment Tracker Table

| Column              | Type               |
| ------------------- | ------------------ |
| id                  | SERIAL PRIMARY KEY |
| last_agent_assigned | INTEGER            |

## Relationships

* One Manager can create many Leads
* One Agent can be assigned multiple Leads
* Leads are linked to Users using Foreign Key
* Activity Logs track lead actions
