# Beginner Guide

## 1. Open The Project

Open this folder in VS Code or IntelliJ:

```text
C:\Users\HP\Documents\Codex\2026-04-27\design-a-solution-for-balancing-diets
```

## 2. Install Missing Tool

Maven is required for Spring Boot.

Download and install Maven:

```text
https://maven.apache.org/download.cgi
```

After installing, check:

```bash
mvn --version
```

## 3. Start Backend

```bash
cd backend
mvn spring-boot:run
```

Keep this terminal running.

## 4. Start Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

## 5. Login

User:

```text
user@example.com
user123
```

Admin:

```text
admin@example.com
admin123
```

## 6. Basic Git Commands

Check changed files:

```bash
git status
```

Stage files:

```bash
git add .
```

Commit:

```bash
git commit -m "Initial diet balance full stack app"
```

Create a GitHub repository, then connect it:

```bash
git remote add origin YOUR_GITHUB_REPO_URL
git branch -M main
git push -u origin main
```

## 7. What To Learn From This Project

- React pages are in `frontend/src/pages`.
- Axios API setup is in `frontend/src/api/client.js`.
- Login session logic is in `frontend/src/state/AuthContext.jsx`.
- Spring Boot controllers are in `backend/src/main/java/com/dietbalance/controller`.
- Database models are in `backend/src/main/java/com/dietbalance/model`.
- JWT security is in `backend/src/main/java/com/dietbalance/security`.

