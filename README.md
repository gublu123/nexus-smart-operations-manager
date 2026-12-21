# NEXUS – Smart Operations Manager

<p align="center">
  <strong>A MERN-based workspace for intelligent operations and resource management.</strong>
</p>

<p align="center">
  Manage tasks, equipment inventory and maintenance operations through one centralized workspace.
</p>

---

## Application Screenshots

### Dashboard
![NEXUS Dashboard](screenshots/dashboard.png)

### Task Management
![Task Management](screenshots/tasks.png)

### Inventory Management
![Inventory Management](screenshots/inventory.png)

### Maintenance Management
![Maintenance Management](screenshots/maintenance.png)

---

## Key Features

- **Authentication:** Secure user registration and login using JWT and bcrypt password hashing.
- **Dashboard:** Overview of tasks, completed work, open tasks and inventory.
- **Task Management:** Create, prioritize, track, update and delete tasks.
- **Inventory Management:** Manage equipment, quantities and equipment conditions.
- **Maintenance Management:** Report equipment issues, assign priorities and track maintenance status.
- **User-specific Records:** Resource operations are protected and scoped to authenticated users.
- **REST API:** Organized Express routes and controllers with validation and error handling.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Validation | Express Validator |
| Security | Helmet, CORS |
| Testing | Node.js Test Runner, Supertest |
| Version Control | Git, GitHub |

## Project Structure

```text
nexus-smart-operations-manager/
├── client/
│   └── src/
│       ├── services/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   └── server.js
├── docs/
├── screenshots/
│   ├── dashboard.png
│   ├── tasks.png
│   ├── inventory.png
│   └── maintenance.png
├── .gitignore
├── package.json
└── README.md
```

## Requirements

- Node.js 20 or later
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/gublu123/nexus-smart-operations-manager.git
cd nexus-smart-operations-manager
```

### 2. Install dependencies

```bash
npm run install:all
```

### 3. Configure environment variables

Create `server/.env` using `server/.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
```

Use your own MongoDB connection string and a strong random JWT secret.

**Never commit your `.env` file to GitHub.**

### 4. Start the application

```bash
npm run dev
```

### 5. Access the application

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend Health Check | http://localhost:5000/api/health |

## API Documentation

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Retrieve authenticated user |

### Tasks

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Inventory

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/inventory` | Retrieve inventory |
| POST | `/api/inventory` | Add inventory item |
| PATCH | `/api/inventory/:id` | Update inventory |
| DELETE | `/api/inventory/:id` | Delete inventory item |

### Maintenance

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/maintenance` | Retrieve maintenance records |
| POST | `/api/maintenance` | Report an issue |
| PATCH | `/api/maintenance/:id` | Update maintenance record |
| DELETE | `/api/maintenance/:id` | Delete maintenance record |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/stats` | Retrieve dashboard statistics |

Protected endpoints require a valid JWT bearer token:

```http
Authorization: Bearer <token>
```

## Testing

The backend test suite uses Node.js's built-in test runner and Supertest.

Run the test suite:

```bash
npm test --prefix server
```

### Verified Test Results

<text>**

## CodeZero AI-Assisted Development

CodeZero AI IDE was used during the development and review of NEXUS Smart Operations Manager.

### Activities Performed

1. **Project Architecture Analysis** – Reviewed the project's purpose, technology stack, folder structure, and application flow.
   - Evidence: `screenshots/code0/code0-activity-1.png`

2. **React Frontend Review** – Analysed component structure, state management, authentication, API integration, accessibility, and responsive design.
   - Evidence: `screenshots/code0/activity-2-react-review.png`

3. **React Frontend Improvement** – Improved sidebar active-state highlighting using React Router. Verified navigation across Overview, Tasks, Inventory, and Maintenance.
   - Evidence: `screenshots/code0/activity-3-react-improvement.png`

4. **MongoDB Integration Review** – Reviewed database configuration, Mongoose schemas, validation, ownership relationships, and indexing recommendations.
   - Evidence: `screenshots/code0/activity-4-mongodb-review.png`

5. **Backend API Review** – Reviewed Express routes, controllers, authentication middleware, CRUD operations, and API security recommendations.
   - Evidence: `screenshots/code0/activity-5-api-review.png`

CodeZero was used for project analysis, code review, and a targeted frontend improvement. The implemented change was manually verified, and backend tests and the frontend production build passed afterwards.