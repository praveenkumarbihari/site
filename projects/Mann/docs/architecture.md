# Mann — System Architecture

## High-level diagram

```text
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Landing   │     │   Flutter   │     │  Admin UI   │
│  (Next.js)  │     │    App      │     │  (future)   │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │ HTTPS / REST
                    ┌──────▼──────┐
                    │   Backend   │
                    │  API Server │
                    │ (Node.js/TS)│
                    └──────┬──────┘
           ┌───────────────┼───────────────┐
           │               │               │
    ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
    │ PostgreSQL  │ │ Object Store│ │   Redis     │
    │  (metadata) │ │ (audio/art) │ │ (cache/jobs)│
    └─────────────┘ └─────────────┘ └─────────────┘
                           │
                    ┌──────▼──────┐
                    │  Payments   │
                    │ (Razorpay/  │
                    │  Stripe IN) │
                    └─────────────┘
```

## Applications

### 1. Landing (`apps/landing`)

**Purpose:** Marketing, waitlist, artist signup CTA, product story.

**Stack:** Next.js 14+ (App Router), TypeScript, Tailwind CSS

**Pages (initial):**
- `/` — Hero, value props (Listen / Support / Create)
- `/artists` — For creators
- `/about` — Mission & philosophy
- `/waitlist` — Early access signup (optional)

### 2. Backend (`apps/backend`)

**Purpose:** Auth, catalogue, uploads, streaming, analytics, payments.

**Stack:**
- Runtime: Node.js 20+
- Framework: Express + TypeScript
- Database: PostgreSQL (Prisma ORM)
- Storage: S3-compatible (AWS S3 / MinIO / Cloudflare R2)
- Cache/queue: Redis + BullMQ (background jobs)
- Payments: Razorpay (India-first)

**Core services:**
| Service | Responsibility |
|---------|----------------|
| Auth | Registration, login, JWT, roles |
| Catalogue | Artists, tracks, albums, search |
| Media | Upload processing, transcoding (future), CDN URLs |
| Streaming | Signed/range-request audio delivery |
| Discovery | Home sections, rising artists ranking |
| Analytics | Listen events, artist dashboard aggregates |
| Payments | Support transactions, commission, ledger |
| Moderation | Content review, takedowns |

### 3. Mobile (`apps/mobile`)

**Purpose:** Primary listener and artist experience.

**Stack:** Flutter 3.16+, Dart 3+, Riverpod, Dio (HTTP), just_audio (playback)

**Feature modules:**
```
lib/
├── core/           # config, network, theme, routing
├── features/
│   ├── auth/
│   ├── home/
│   ├── search/
│   ├── player/
│   ├── artist/
│   ├── library/
│   ├── support/
│   └── creator/    # upload, dashboard (artist mode)
└── shared/         # widgets, models
```

## Streaming design

1. Artist uploads audio → backend validates → stores in object storage
2. Backend generates `audio_key` and stores metadata in PostgreSQL
3. Client requests `GET /api/v1/tracks/:id/stream`
4. Backend returns redirect to signed URL OR proxies with `Accept-Ranges` support
5. Listen events posted asynchronously (`POST /api/v1/listen-events`)

**Supported formats (MVP):** MP3, AAC; max file size TBD (e.g. 50MB)

## Security

- HTTPS everywhere
- JWT access + refresh tokens
- RBAC: `listener`, `artist`, `admin`
- Signed URLs for media (time-limited)
- Rate limiting on upload and auth endpoints
- Idempotent payment webhooks
- Creator KYC before payout

## Environment strategy

| Environment | Purpose |
|-------------|---------|
| local | Docker Compose (Postgres, MinIO, Redis) |
| staging | Pre-production testing |
| production | Live users |

## Shared package (`packages/shared`)

TypeScript types shared between backend and tooling:
- API request/response DTOs
- Enums: `CreationType`, `TransactionStatus`, `UserRole`
- Constants: commission rates, preset support amounts
