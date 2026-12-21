# NEXUS – Smart Operations Manager

A MERN application for managing projects, tasks, equipment inventory and maintenance operations.

## Stack
- MongoDB + Mongoose
- Express.js + Node.js
- React + Vite
- JWT authentication, bcrypt password hashing
- Vitest (frontend-ready) / Node test runner and Supertest (backend)

## Requirements
Node.js 20+, npm, and a MongoDB connection (local MongoDB or MongoDB Atlas).

## Setup
1. Install dependencies: `npm run install:all`
2. Copy `server/.env.example` to `server/.env` and set `MONGODB_URI` and a long random `JWT_SECRET`.
3. Start both applications: `npm run dev`
4. Frontend: http://localhost:5173
5. API health: http://localhost:5000/api/health

## Initial workflows
Register an account, sign in, then create and manage tasks and inventory items. Records are scoped to the authenticated user.

## API
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/POST /api/tasks`, `PATCH/DELETE /api/tasks/:id`
- `GET/POST /api/inventory`, `PATCH/DELETE /api/inventory/:id`
- `GET /api/dashboard/stats`

All resource routes require `Authorization: Bearer <token>`.

## Code0 development log
Complete this section with genuine evidence from your own Code0 sessions:
1. Project understanding: ask Code0 to explain the generated folder structure; independently verify the entry points and scripts.
2. React components: use Code0 to help build/refactor a component; run it and inspect responsive behavior.
3. API implementation: use Code0 to assist with an endpoint; verify request/response behavior with an API client.
4. Database integration: use Code0 to review a Mongoose model; verify persisted documents in MongoDB.
5. Debugging/testing: use Code0 to investigate a reproducible failure; rerun the relevant test and record the outcome.

Do not claim any Code0 activity until you have actually performed and verified it.

## Security and production notes
This is a development starter. Before public production use, add rate limiting, email verification/password reset, audit logging, stricter role-based access, CSRF strategy if using cookies, centralized observability, backups, and deployment secrets. Never commit `.env`.
