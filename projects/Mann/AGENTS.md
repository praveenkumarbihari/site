# Mann — Agent Instructions

Read this file and `docs/` before making changes. This is a **creator-first music platform**, not a Spotify clone.

**Current build plan:** [docs/implementation-plan.md](docs/implementation-plan.md) — Landing page → Backend streaming → Flutter player.

## Project layout

| Path | Purpose |
|------|---------|
| `apps/landing` | Public marketing site (Next.js, TypeScript, Tailwind) |
| `apps/backend` | REST API, song uploads, streaming URLs, payments (Node.js, TypeScript) |
| `apps/mobile` | Flutter app for listeners and artists |
| `packages/shared` | Shared TypeScript types and API contracts |
| `docs/` | Product requirements, architecture, API spec |

## Core principles (always follow)

1. **Free listening** — Never gate music playback behind a listener subscription.
2. **Creator-first** — Artists own audience relationships; platform takes commission on transactions.
3. **No pay-to-win discovery** — Support is one signal among many, never the sole ranking factor.
4. **AI transparency** — Tracks must declare HUMAN / AI / HYBRID creation type.
5. **Trust before scale** — KYC for payouts, rights declarations, moderation workflows.

## MVP scope (Phase 1 only unless asked)

Build only P0 features from `docs/mvp-scope.md`:

- Auth, onboarding, home feed, search, player, artist profiles, follow, save
- Artist upload → metadata → publish workflow
- Streaming API with range requests
- Direct artist support + commission split
- Basic artist analytics dashboard

**Do not build** in MVP unless explicitly requested: fan clubs, memberships, livestream, AI studio, licensing, ticketing, merch.

## Tech conventions

### Backend

- TypeScript, Express (or Fastify)
- MongoDB for document data (Docker Compose)
- Object storage (S3-compatible) for audio and artwork
- JWT or session auth; role-based access (listener, artist, admin)
- Idempotent payment webhooks; auditable transaction ledger

### Landing

- Next.js App Router, server components where appropriate
- Mobile-first responsive design
- India-first messaging (₹ pricing, regional languages)

### Flutter

- Clean architecture: `features/`, `core/`, `shared/`
- Riverpod or Bloc for state (pick one and stay consistent)
- Consume backend REST API; use platform audio player for streaming

### Shared

- API request/response types live in `packages/shared`
- Keep backend and mobile contracts in sync

## Key entities

User → Artist (1:1 optional) → Tracks → ListenEvents, Follows, SupportTransactions

See `docs/data-model.md` for full schema.

## When unsure

1. Check `docs/mvp-scope.md` for feature priority (P0/P1/P2/P3).
2. Check `docs/api-spec.md` for endpoint contracts.
3. Prefer minimal diffs; match existing patterns in each app.
