# Mann — Creator-First Music Platform

> **Music is free. Artists aren't.**

A free music streaming and creator-economy platform where listeners discover independent artists, fans support creators directly, and artists publish music without a mandatory listener subscription.

## Product thesis

- **Listen** — Free streaming for listeners (India-first, indie artists wedge)
- **Support** — Direct fan-to-artist payments with transparent commission split
- **Create** — AI music studio (Phase 3+)

**North star metric:** Weekly Meaningful Music Connections (WMMC)

## Monorepo structure

```
Mann/
├── apps/
│   ├── landing/     # Marketing website (Next.js)
│   ├── admin/       # Admin panel — users, uploads (Next.js)
│   ├── backend/     # API, uploads, streaming (Node.js + TypeScript)
│   └── mobile/      # Listener & artist app (Flutter)
├── docs/            # Product & technical documentation
├── packages/
│   └── shared/      # Shared types & constants
└── .cursor/rules/   # Persistent AI context
```

## Quick start

### Prerequisites

- Node.js 20+
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (MongoDB, MinIO, Redis, backend API)
- Flutter 3.16+ (for mobile)

### Landing page

```bash
cd apps/landing
npm install
npm run dev
```

### Backend API (Docker)

```bash
docker compose up -d --build
docker compose exec backend node dist/scripts/seed.js
```

API: http://localhost:4000/health — see [docs/getting-started.md](docs/getting-started.md)

### Flutter app

```bash
cd apps/mobile
flutter pub get
flutter run
```

## Documentation

| Document | Description |
|----------|-------------|
| **[docs/implementation-plan.md](docs/implementation-plan.md)** | **Build plan: Landing → Backend streaming → Flutter player** |
| [docs/vision.md](docs/vision.md) | Vision, principles, positioning |
| [docs/mvp-scope.md](docs/mvp-scope.md) | Phase 1 MVP features |
| [docs/architecture.md](docs/architecture.md) | System design & tech stack |
| [docs/api-spec.md](docs/api-spec.md) | REST API endpoints |
| [docs/data-model.md](docs/data-model.md) | Database entities |
| [docs/roadmap.md](docs/roadmap.md) | Phased rollout |
| [docs/getting-started.md](docs/getting-started.md) | Dev environment setup |
| [docs/source/](docs/source/) | Full PRD source documents |

## MVP question

> Will listeners discover independent artists and voluntarily support them?

Phase 1 validates this with: free streaming, artist upload/publish, follow, and direct support payments.

## License

Proprietary — All rights reserved.
