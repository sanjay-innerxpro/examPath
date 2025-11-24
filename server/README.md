# Backend for examPath

This is a minimal Express backend used by the Ionic frontend in this repository.

Quick start

1. Open a terminal in `server/`.
2. Install dependencies: `npm install`.
3. Start in development: `npm run dev` (requires nodemon) or `npm start`.

API endpoints

- GET /api/health -> returns { status: 'ok', time }
- GET /api/items -> returns an array of items
- POST /api/items -> create an item with JSON body: { "name": "Item name" }

CORS is enabled for localhost development.

Notes

- This is intentionally minimal. For production consider adding validation, authentication, persistent storage, logging, and environment config.
