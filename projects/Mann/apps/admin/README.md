# Mann Admin Panel

Web admin for managing users, artists, tracks, and song uploads.

## Setup

Backend must be running first (`npm run dev:backend` from repo root).

```bash
cd apps/admin
npm install
npm run dev
```

Open [http://localhost:3002](http://localhost:3002)

## Default login

After running `npm run db:seed` in backend:

- **Email:** admin@mann.app
- **Password:** admin123

Change via `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `apps/backend/.env`.

## Features

- Dashboard — users, tracks, plays stats
- Users — search, change role, suspend/activate
- Artists — create artist accounts
- Tracks — list, publish, unpublish, delete
- Upload — multipart song upload with metadata
