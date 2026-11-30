# OGBLOX API
Cloudflare Worker entry point: `worker.js`.

Bind your D1 database to the Worker with variable name `DB`, then apply `schema.sql`.

Routes:
- `GET /` — service status
- `GET /games` — latest game records

Account creation and sign-in are not enabled until secure password hashing, validation, rate limiting, and session handling are implemented.