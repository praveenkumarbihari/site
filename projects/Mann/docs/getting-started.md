# Getting Started with Mann

## 1. Install dependencies

```bash
cd Mann
npm install
```

## 2. Start infrastructure (Docker)

Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/).

```bash
# From repo root — MongoDB, MinIO, Redis, and Backend API
docker compose up -d --build

# Seed demo data (admin, artist, tracks)
docker compose exec backend node dist/scripts/seed.js
```

| Service | URL |
|---------|-----|
| API | http://localhost:4000/health |
| MinIO console | http://localhost:9001 (mann / mann_dev_secret) |
| MongoDB | localhost:27017 (mann / mann_dev) |

**Demo login (Flutter app):** phone `9876543210`, OTP `123456`  
**Admin panel:** `admin@mann.app` / `admin123`

### Run backend locally (optional)

Start only infra, run API on the host for hot reload:

```bash
docker compose up -d mongodb redis minio
cd apps/backend
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

## 3. Landing page

```bash
cd apps/landing
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or 3001 if 3000 is busy).

From repo root: `npm run dev` or `npm run dev:landing`

## 4. Admin panel

```bash
cd apps/admin
npm run dev
```

Open [http://localhost:3002](http://localhost:3002)

## 5. Flutter app

Requires [Flutter SDK](https://docs.flutter.dev/get-started/install).

**Start the backend first** (step 2), then:

```bash
cd apps/mobile
flutter pub get
flutter run
# iOS simulator:
flutter run --dart-define=API_BASE_URL=http://localhost:4000/api/v1
```

Tap any track on Home → mini player → tap for full player with seek.

## Quick test (streaming)

```bash
curl.exe http://localhost:4000/api/v1/home
curl.exe -I -H "Range: bytes=0-1023" http://localhost:4000/api/v1/tracks/{track-id}/stream
```

## Project docs

- [implementation-plan.md](./implementation-plan.md) — Build plan
- [mvp-scope.md](./mvp-scope.md) — Phase 1 features
- [api-spec.md](./api-spec.md) — REST API
