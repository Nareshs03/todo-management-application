# Todo Management Application API Documentation

This document describes the REST API provided by the backend service. All endpoints return JSON responses and use standard HTTP status codes.

Base URL: `http://localhost:5000`

## Endpoints

### 1. Get All Todos (with Search, Filter, Sort)
- **Method:** `GET`
- **URL:** `/todos`
- **Query Parameters (Optional):**
  - `search`: String (searches title, description, category, tags)
  - `priority`: String (High, Medium, Low)
  - `status`: String (completed, pending)
  - `category`: String
  - `sort`: String (newest, oldest, priority, duedate, alphabetical)
- **Response:**
  - `200 OK`: Array of todo objects.

**Example Request:**
`GET /todos?search=react&priority=high&sort=newest`

**Example Response:**
```json
[
  {
    "id": 1,
    "title": "Finish React Assignment",
    "description": "Complete frontend pages",
    "completed": false,
    "priority": "High",
    "category": "College",
    "tags": ["React", "Express"],
    "notes": "Need before Monday",
    "dueDate": "2026-07-01",
    "createdAt": "2026-06-28T10:00:00.000Z",
    "updatedAt": "2026-06-28T10:00:00.000Z"
  }
]
```

---

### 2. Get Todo by ID
- **Method:** `GET`
- **URL:** `/todos/:id`
- **Response:**
  - `200 OK`: Single todo object.
  - `404 Not Found`: If todo does not exist.

**Example Request:**
`GET /todos/1`

---

### 3. Create Todo
- **Method:** `POST`
- **URL:** `/todos`
- **Request Body:**
  - `title` (required): String
  - `description` (optional): String
  - `completed` (optional): Boolean (default false)
  - `priority` (optional): String (default Medium)
  - `category` (optional): String (default General)
  - `tags` (optional): Array of strings
  - `notes` (optional): String
  - `dueDate` (optional): String (ISO Date or YYYY-MM-DD)
- **Response:**
  - `201 Created`: The created todo object.
  - `400 Bad Request`: If title is missing.

**Example Request Body:**
```json
{
  "title": "Buy groceries",
  "priority": "Low",
  "category": "Shopping"
}
```

---

### 4. Update Todo
- **Method:** `PUT`
- **URL:** `/todos/:id`
- **Request Body:** Any valid todo fields (except `id` and `createdAt`).
- **Response:**
  - `200 OK`: The updated todo object.
  - `404 Not Found`: If todo does not exist.

**Example Request Body:**
```json
{
  "completed": true,
  "status": "completed"
}
```

---

### 5. Delete Todo
- **Method:** `DELETE`
- **URL:** `/todos/:id`
- **Response:**
  - `200 OK`: Success message.
  - `404 Not Found`: If todo does not exist.

**Example Response:**
```json
{
  "message": "Todo deleted successfully"
}
```
