# Task Management System API

A beginner-friendly REST API built with **Node.js, Express.js, MongoDB and Mongoose**. It lets you create, view, update, delete, search, filter and sort tasks. Data is stored in MongoDB and remains available after the server restarts.

## Features

### Core requirements
- Express server and Express Router
- MongoDB connection through Mongoose
- Task schema with automatic `createdAt` and `updatedAt`
- Create, read, update and delete tasks
- Validation for title, status, priority and supported update fields
- Meaningful JSON responses and centralized error handling
- Environment variables for configuration
- Postman collection included

### Additional features
- Filter by status and priority
- Search task titles (case-insensitive)
- Sort by creation date or due date
- Task summary endpoint
- Pagination (`page` and `limit`)
- Overdue tasks endpoint

## Tech stack

- Node.js
- Express.js
- MongoDB / MongoDB Atlas
- Mongoose
- dotenv
- cors
- Nodemon (development only)
- Postman
- Git and GitHub

## Folder structure

```text
task-management-system/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   ├── asyncHandler.js
│   └── errorMiddleware.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
├── postman/
│   └── Task-Management-API.postman_collection.json
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Prerequisites

Install:
1. Node.js (LTS) and npm
2. Visual Studio Code
3. MongoDB Community Server running locally **or** a MongoDB Atlas account
4. Postman
5. Git

Check Node and npm:

```bash
node -v
npm -v
```

## Run locally in VS Code

1. Extract the ZIP file.
2. Open the `task-management-system` folder in VS Code.
3. Open Terminal → New Terminal.
4. Install packages:

```bash
npm install
```

5. Create a file named `.env` in the project root. Copy the contents of `.env.example` into it.
6. For local MongoDB, use:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/task_management_db
NODE_ENV=development
```

   If using Atlas, replace the URI with your Atlas connection string. Replace the username, password and database name with your own values. Do not put the real URI in GitHub.

7. Start the development server:

```bash
npm run dev
```

Expected terminal messages include `MongoDB connected` and `Server running on http://localhost:5000`.

Open `http://localhost:5000` in a browser. You should receive a JSON health response.

## API endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Server and database status |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get one task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Task counts by status |
| GET | `/api/tasks/overdue` | Incomplete tasks past due date |

### Create task example

`POST /api/tasks` with Body → raw → JSON:

```json
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-20"
}
```

Only `title` is required. Defaults: `status` = `Pending`, `priority` = `Medium`. Description and due date are optional.

### Query examples

```text
GET /api/tasks?status=Pending
GET /api/tasks?priority=High
GET /api/tasks?search=assignment
GET /api/tasks?sort=latest
GET /api/tasks?sort=oldest
GET /api/tasks?sort=dueDate
GET /api/tasks?sort=-dueDate
GET /api/tasks?page=1&limit=5
GET /api/tasks?status=Pending&priority=High&search=node&sort=latest&page=1&limit=10
```

Allowed status: `Pending`, `In Progress`, `Completed`.

Allowed priority: `Low`, `Medium`, `High`.

### Update task example

`PATCH /api/tasks/TASK_ID`:

```json
{
  "status": "In Progress",
  "priority": "High"
}
```

You can update any combination of `title`, `description`, `status`, `priority` and `dueDate`.

## HTTP status codes

- `200` – Request successful
- `201` – Task created
- `400` – Invalid input or invalid ID
- `404` – Task or route not found
- `500` – Unexpected server error

## Postman testing

1. Start the server.
2. Open Postman.
3. Import `postman/Task-Management-API.postman_collection.json`.
4. The collection uses `http://localhost:5000` as its `baseUrl`.
5. Run requests in this order: Health Check → Create Task → Get All Tasks → Get Task by ID → Update Task → Stats → Overdue Tasks → Delete Task.
6. The Create Task request saves the returned task ID into the collection variable `taskId`, so the ID-based requests can use it automatically.
7. Also test invalid status, invalid priority, missing title, invalid ID and a non-existing ID. Confirm the JSON message and status code.

For screenshots, capture successful create/list/get/update/delete requests and at least two error responses in Postman.

## Git and GitHub

Create a new **public** GitHub repository named `task-management-system`.

From the project terminal:

```bash
git init
git add .
git commit -m "chore: initialize task management API"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/task-management-system.git
git push -u origin main
```

Replace the URL with your own repository URL. Continue making meaningful commits as you complete and test each feature. Do not commit `.env` or `node_modules`.

Suggested commit plan (make each commit after completing/testing the named work):
1. `chore: initialize project structure`
2. `feat: configure express server`
3. `feat: connect mongodb with mongoose`
4. `feat: add task schema and model`
5. `feat: create task endpoint`
6. `feat: retrieve all tasks`
7. `feat: retrieve task by id`
8. `feat: update task endpoint`
9. `feat: delete task endpoint`
10. `feat: add task validation and error handling`
11. `feat: add task filters search and sorting`
12. `feat: add task statistics endpoint`
13. `feat: add pagination and overdue tasks`
14. `docs: add setup guide and postman collection`

These are suggested milestones, not commits to fake or create all at once. Make commits as real work is completed.

## Deploy to Render with MongoDB Atlas

### MongoDB Atlas
1. Create a free Atlas cluster.
2. Create a database user with a strong password.
3. In Network Access, allow your deployment host to connect. For a beginner demo, Atlas may allow `0.0.0.0/0`; use this only with a strong database password and review access settings afterward.
4. Select Connect → Drivers and copy the Node.js connection string.
5. Replace the password placeholder and add your database name, for example `task_management_db`.

### Render
1. Push the project to GitHub.
2. In Render, create a new **Web Service** and connect your repository.
3. Runtime: Node. Build command: `npm install`. Start command: `npm start`.
4. Add environment variables in Render:
   - `MONGODB_URI` = your Atlas connection string
   - `NODE_ENV` = `production`
   - `PORT` is normally supplied by Render; the application reads it automatically.
5. Deploy. Open the Render URL. The root endpoint should return JSON.
6. Test the live API in Postman using `https://YOUR-SERVICE.onrender.com` as the base URL.

Do not place Atlas credentials in README, screenshots, source code or GitHub.

## AI usage note

AI assistance was used to help plan the folder structure, draft and explain parts of the Express/Mongoose implementation, prepare the Postman collection and README, and troubleshoot setup. The learner should review, run, test and understand every file before submission and should disclose AI assistance according to the trainer's instructions.

## Viva preparation

Be ready to explain:
- What Node.js and Express do
- What a REST API is and why GET, POST, PATCH and DELETE are used
- What Mongoose schema/model means
- Why MongoDB stores task documents
- Difference between route parameters (`:id`) and query parameters (`?status=Pending`)
- How middleware works
- Why `.env` and `.gitignore` are important
- How validation and HTTP status codes work
- How to test an endpoint in Postman

## Important

This is a backend-only milestone. Authentication and frontend UI are intentionally not included because they are not mandatory in the supplied project scope.
