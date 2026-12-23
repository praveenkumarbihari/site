# Mann Backend API

REST API for music catalogue, uploads, streaming, analytics, and fan support payments.

## Docker (recommended)

From repo root:

```bash
docker compose up -d --build
docker compose exec backend node dist/scripts/seed.js
```

API: `http://localhost:4000/api/v1`

Stack: **MongoDB** + **MinIO** (audio storage) + **Redis** + Node.js API.

## Local development

Start infra only, run API with file watch:

```bash
docker compose up -d mongodb redis minio minio-init
cd apps/backend
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

## Structure

```
src/
├── index.ts              # Entry point
├── app.ts                # Express app setup
├── config/               # Environment config
├── routes/               # Route handlers
├── services/             # Business logic
├── middleware/           # Auth, RBAC, error handling
└── lib/                  # DB client, storage, payments
prisma/
└── schema.prisma         # MongoDB schema (prisma db push)
```

## Key endpoints

See [docs/api-spec.md](../../docs/api-spec.md) for the full specification.

| Endpoint | Purpose |
|----------|---------|
| `GET /health` | Health check |
| `POST /auth/otp/send` | Send phone OTP |
| `POST /auth/otp/verify` | Verify OTP, get JWT |
| `GET /tracks` | List published tracks |
| `GET /tracks/:id/stream` | Audio streaming (range requests) |
| `POST /tracks` | Upload song (multipart) |

## Docs

- Architecture: [docs/architecture.md](../../docs/architecture.md)
- Data model: [docs/data-model.md](../../docs/data-model.md)
