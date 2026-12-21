# Architecture

The React/Vite client communicates with an Express REST API through Axios. Express routes delegate to controllers, Mongoose models persist data in MongoDB, and JWT middleware protects user-scoped resources. Passwords are hashed with bcryptjs. The API returns JSON and a centralized error handler normalizes common failures.

## Request flow
Browser → React page → Axios service → Express route → auth middleware → controller → Mongoose → MongoDB.
