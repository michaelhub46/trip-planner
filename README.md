# Trip Planner API

A Node.js/Express API for searching, saving, and syncing trips.

## Features
- Search for trips by origin and destination (3-letter codes, e.g., PEK, ATL)
- Save trips with notes
- Retrieve and delete saved trips
- Sync trips with external sources (cron job support)

## Tech Stack
- Node.js
- Express
- Sequelize (PostgreSQL, MySQL, etc.)
- Jest (testing)
- Docker (optional)

## Getting Started

### Prerequisites
- Node.js >= 16
- npm
- (Optional) Docker & Docker Compose

### Install
```sh
npm install
```

### Environment
Copy `.env.example` to `.env` and set your DB and other secrets.

### Run Locally
```sh
npm start
```

### Run with Docker
```sh
docker-compose up
```

### Run Tests
```sh
npm run test
```

## API Endpoints

- `GET /api/trips?origin=PEK&destination=ATL` — Search trips
- `POST /api/saved-trips` — Save a trip `{ trip_id: uuid, notes: string }`
- `GET /api/saved-trips` — List saved trips
- `DELETE /api/saved-trips/:id` — Delete saved trip
- `POST /api/sync/trigger` — Trigger sync
- `GET /api/sync/status` — Sync status

NOTE: `api-endpoints.http`: The VS Code REST Client extension is included for easy API testing.

---

## Data Sync & Rate Limiting Strategies

### Fetching & Populating Trips
- Use reputable travel/flight APIs (e.g., Amadeus, Skyscanner) and fetch in batches.
- Schedule regular syncs (e.g., cron jobs) for updates.
- Use incremental updates (fetch only new/changed data).
- Validate and deduplicate data (enforce 3-letter codes, UUIDs).
- Use background workers/queues for heavy syncs.
- Use bulk inserts (e.g., Sequelize `bulkCreate`) for efficiency.
- Monitor and log sync status and errors.

### Avoiding Third-Party API Rate Limiting
- Implement caching (e.g., Redis) to avoid duplicate requests.
- Use rate limiting/throttling libraries (e.g., `bottleneck`).
- Batch requests where possible.
- Respect `Retry-After` headers from APIs.
- Distribute requests over time (background jobs/queues).
- Rotate between multiple API keys/accounts (if allowed).
- Monitor your request usage and alert on limits.
- Use exponential backoff on HTTP 429 errors.
