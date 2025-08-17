
# Task Manager Backend (Node.js + Express + MySQL)

## Setup
```bash
cd backend
npm install
cp .env.example .env   # edit with your MySQL credentials
npm run dev            # starts on http://localhost:5000
```

Ensure MySQL is running and database is created:

```sql
CREATE DATABASE taskdb;
```
The backend will auto-create `tasks` table.
