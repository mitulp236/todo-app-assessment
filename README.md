# Todo App

Simple todo application with categories.

## Getting Started

### Backend
```bash
cd backend
npm install
npm run dev
```
Server runs on http://localhost:3001

### Frontend
```bash
cd frontend
npm install
npm run dev
```
App runs on http://localhost:5173

## Features

- Create/edit/delete todos
- Organize by categories
- Filter by status (all/active/completed)
- Sort by date
- Mark as complete

## API Endpoints

**Todos:**
- GET `/api/todos` - get all
- POST `/api/todos` - create
- PUT `/api/todos/:id` - update
- DELETE `/api/todos/:id` - delete

**Categories:**
- GET `/api/categories` - get all
- POST `/api/categories` - create
- DELETE `/api/categories/:id` - delete

## Notes

- In-memory storage (data resets on restart)
- Backend port 3001
