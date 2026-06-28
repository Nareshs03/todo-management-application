# Features

## Frontend (React + Tailwind CSS)
- **Dashboard Statistics**: View visual summaries of Total, Completed, Pending, and Overdue tasks.
- **Advanced Filtering & Sorting**: Filter tasks by status (Pending, Completed), Priority (Low, Medium, High), and Sort by Newest, Oldest, Priority, or Due Date.
- **Search Functionality**: Quickly find tasks by searching through titles, descriptions, categories, or tags.
- **Multi-page Navigation**: Utilizes React Router for distinct Dashboard (`/`) and Details/Editing (`/todo`) pages.
- **CRUD Operations**: Seamlessly Create, Read, Update, and Delete tasks.
- **Toast Notifications**: Get real-time feedback on actions via `react-hot-toast`.
- **Responsive Design**: Fully responsive layout optimized for mobile, tablet, and desktop viewing using Tailwind CSS.

## Backend (Node.js + Express)
- **RESTful API**: Standardized HTTP endpoints for all CRUD actions.
- **Robust Query Engine**: Backend dynamically filters, searches, and sorts tasks based on URL query parameters.
- **File-based Storage**: Persists data efficiently in `todos.json` without requiring a dedicated database setup.
- **Error Handling**: Standardized error responses to ensure the frontend can gracefully handle issues.
- **CORS Support**: Configured to securely accept requests from the frontend client.

## Task Management

- Create new tasks with title, description, priority, category, tags, notes, and due date.
- Edit existing tasks.
- Mark tasks as completed.
- Delete tasks with confirmation.
- View detailed information for each task.
