# TaskMaster - Todo Management Application

A full-stack Todo Management Application built using **React**, **Node.js**, and **Express.js**. The application enables users to create, manage, update, search, filter, sort, and track their daily tasks through a clean and responsive interface.

This project was developed as a demonstration of full-stack web development using a React frontend and an Express REST API with file-based JSON storage.

---

## Features

* Create, view, update, and delete tasks (CRUD)
* Dashboard displaying Total, Completed, Pending, and Overdue tasks
* Progress tracking based on completed tasks
* Search tasks by title, description, category, or tags
* Filter tasks by status and priority
* Sort tasks by newest, oldest, priority, or due date
* Multi-page navigation using React Router
* Task detail page with editing capabilities
* Responsive user interface built with Tailwind CSS
* File-based JSON storage without requiring a database

A complete feature description is available in **FEATURES.md**.

---

## Technology Stack

### Frontend

* React
* Vite
* Tailwind CSS
* React Router
* Axios
* React Hot Toast

### Backend

* Node.js
* Express.js
* File-based JSON Storage
* CORS

---

## Project Structure

```
todo-app/
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── data/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── vite.config.js
│   └── package.json
│
├── README.md
├── FEATURES.md
└── API.md
```

---

## Installation

### Clone the repository

```bash
git clone <repository-url>
cd todo-app
```

---

## Running the Backend

```bash
cd backend
npm install
npm run dev
```

The backend server starts at:

```
http://localhost:5000
```

---

## Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser using the URL displayed by Vite (typically `http://localhost:5173`).

---

## API Documentation

Detailed API documentation is available in **API.md**.

---

## Screenshots

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Task Details

![Task Details](screenshots/task-details.png)

### Task List

![Task List](screenshots/task-list.png)

## Future Enhancements

* User authentication and authorization
* Due date reminders
* Dark mode
* Task sharing
* Database integration (MongoDB/MySQL)
* Email notifications

---

## License

This project was developed for educational purposes.
