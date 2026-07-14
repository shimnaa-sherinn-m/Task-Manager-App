# Task Manager App

A full-stack Task Manager application with JWT authentication, complete CRUD
operations, and a clean, responsive UI with dark mode.

Built with the **MERN stack**: MongoDB, Express.js, React, Node.js.

---

## Features

**Core**
- User registration & login (JWT + bcrypt password hashing)
- Add / Edit / Delete tasks
- Mark tasks complete / pending
- Filter tasks: All, Completed, Pending
- Tasks are private per user

**Bonus**
- Priority field (Low / Medium / High) with colored badges
- Due date field, with overdue tasks highlighted in red
- Completion progress bar
- Live search by task title
- Dark / Light mode toggle (persisted in localStorage)

---

## Tech Stack

**Frontend:** React, React Router, Axios
**Backend:** Node.js, Express.js, MongoDB (Mongoose), JWT, bcrypt, dotenv

---

## Folder Structure

```
task-manager-app/
├── backend/
│   ├── config/db.js
│   ├── controllers/authController.js
│   ├── controllers/taskController.js
│   ├── middleware/auth.js
│   ├── models/User.js
│   ├── models/Task.js
│   ├── routes/authRoutes.js
│   ├── routes/taskRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── api/axios.js
    │   ├── context/AuthContext.js
    │   ├── components/ (PrivateRoute, TaskForm, TaskItem, TaskList, FilterBar, ProgressBar)
    │   ├── pages/ (Login, Register, Dashboard)
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── package.json
    └── .env.example
```

---

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB ( free MongoDB Atlas cluster)

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```





Start the server:

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
cp .env.example .env
```




Start the app:

```bash
npm start
```

Frontend runs on `http://localhost:3000`.

### 3. Using the App
1. Go to `http://localhost:3000`
2. Register a new account
3. Add tasks with title, description, priority, and due date
4. Toggle complete/pending, edit, delete, filter, and search
5. Try the dark mode toggle in the top right

---

## API Endpoints

| Method | Endpoint              | Description              | Auth required |
|--------|------------------------|---------------------------|:--------------:|
| POST   | /api/auth/register     | Register a new user       | No |
| POST   | /api/auth/login        | Log in                    | No |
| GET    | /api/auth/me           | Get current user profile  | Yes |
| GET    | /api/tasks             | Get all tasks (supports `?status=` and `?search=`) | Yes |
| POST   | /api/tasks             | Create a task              | Yes |
| PUT    | /api/tasks/:id         | Update a task              | Yes |
| DELETE | /api/tasks/:id         | Delete a task              | Yes |
| PATCH  | /api/tasks/:id/toggle  | Toggle complete/pending    | Yes |

All task routes require an `Authorization: Bearer <token>` header.

---



## Screenshots



**Register**

![Register](./screenshots/register.png)

**Login**

![Login](./screenshots/login.png)

**Dashboard**

![Dashboard](./screenshots/dashboard-light.png)
![Dashboard](./screenshots/dashboard-dark.png)
---



## Author
Shimna Sherin M
📧 shimnahamzam@gmail.com
🔗 github.com/shimnaa-sherinn-m
🔗 linkedin.com/in/shimna-sherinn

## Notes

- Passwords are hashed with bcrypt before being stored.
- JWT tokens expire after 7 days.
- All task operations are scoped to the logged-in user via the token — one user can never see or modify another user's tasks.
- Registration automatically logs the user in and redirects to the dashboard.
