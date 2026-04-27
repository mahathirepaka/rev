# Diet Balance & Nutrient Deficit Detector

Full-stack beginner project using **React + Spring Boot**.

## What It Does

- Users register/login and keep a session with a JWT token.
- Users add daily food intake records.
- Backend calculates nutrient totals and detects deficits.
- Users receive personalized recommendations.
- Admins manage food nutrient data and recommendation records.
- Admins can view user health summary data.

## Project Structure

```text
backend/   Spring Boot REST API
frontend/  React app with routing, forms, validation, Axios, CSS
```

## Prerequisites

Install:

- Java 17 or newer
- Maven
- Node.js 18 or newer

Java and Node are already available on this machine. Maven is currently missing.

## Run Backend

```bash
cd backend
mvn spring-boot:run
```

Backend runs at:

```text
http://localhost:8080
```

H2 database console:

```text
http://localhost:8080/h2-console
```

Use:

```text
JDBC URL: jdbc:h2:mem:dietdb
Username: sa
Password:
```

## Run Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## Demo Accounts

Seeded by backend on startup:

```text
Admin:
admin@example.com
admin123

User:
user@example.com
user123
```

## API Overview

Public:

- `POST /api/auth/register`
- `POST /api/auth/login`

User:

- `GET /api/me`
- `POST /api/intake`
- `GET /api/intake`
- `GET /api/analysis`

Admin:

- `GET /api/admin/users`
- `GET /api/admin/foods`
- `POST /api/admin/foods`
- `PUT /api/admin/foods/{id}`
- `DELETE /api/admin/foods/{id}`
- `GET /api/admin/recommendations`
- `POST /api/admin/recommendations`
- `PUT /api/admin/recommendations/{id}`
- `DELETE /api/admin/recommendations/{id}`

## Learning Checklist Covered

- Routing
- UI/UX and responsive CSS
- Form validation and error handling
- Axios implementation
- Authentication login/register
- JWT session management
- API integration with response/exception handling
- CRUD operations
- Admin/user roles
- Git-ready repository structure

