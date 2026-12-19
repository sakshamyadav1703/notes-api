# Notes API

A REST API for managing notes, built with Node.js, Express, TypeScript and PostgreSQL.

## Features
- Full CRUD for notes
- PostgreSQL storage with parameterized queries (SQL injection safe)
- Input validation and centralized error handling
- Layered structure: routes, controllers, middleware

## Setup
1. Install dependencies: `npm install`
2. Create the table: `psql notesdb -f db/schema.sql`
3. Create a `.env` file:
   ```
   DATABASE_URL=postgresql://localhost:5432/notesdb
   PORT=3000
   ```
4. Start the server: `npm run dev`

## API Endpoints
| Method | Route | Description |
|---|---|---|
| GET | /health | Health check |
| GET | /api/notes | List all notes |
| GET | /api/notes/:id | Get one note |
| POST | /api/notes | Create a note (`title` required, `content` optional) |
| PUT | /api/notes/:id | Update title and/or content |
| DELETE | /api/notes/:id | Delete a note |

## Status Codes
200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found, 500 Internal Server Error

## Example
```bash
curl -X POST localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"First note","content":"Hello Postgres"}'
```