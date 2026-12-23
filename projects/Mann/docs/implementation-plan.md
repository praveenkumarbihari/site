# Mann — Implementation Plan

**Version:** 1.0  
**Date:** 12 September 2026  
**Build order:** Landing Page → Backend Streaming → Flutter Player  
**Scope:** Phase 1 foundation — marketing site, audio upload/stream pipeline, mobile playback

---

## Table of contents

1. [Overview](#1-overview)
2. [Build order & dependencies](#2-build-order--dependencies)
3. [Tech stack (full)](#3-tech-stack-full)
4. [Workstream 1 — Landing page](#4-workstream-1--landing-page)
5. [Workstream 2 — Backend streaming](#5-workstream-2--backend-streaming)
6. [Workstream 3 — Flutter player](#6-workstream-3--flutter-player)
7. [Integration & end-to-end flow](#7-integration--end-to-end-flow)
8. [Environment & infrastructure](#8-environment--infrastructure)
9. [Testing strategy](#9-testing-strategy)
10. [Deployment plan](#10-deployment-plan)
11. [Timeline & milestones](#11-timeline--milestones)
12. [Acceptance criteria](#12-acceptance-criteria)
13. [Risks & decisions log](#13-risks--decisions-log)

---

## 1. Overview

This document is the **execution blueprint** for the first three deliverables of Mann:

| # | Deliverable | Outcome |
|---|-------------|---------|
| 1 | **Landing page** | Public marketing site that explains the product and drives app/artist signups |
| 2 | **Backend streaming** | API that accepts song uploads, stores audio, and serves streamable URLs with seek support |
| 3 | **Flutter player** | Mobile app that fetches tracks from the API and plays them with play/pause/seek |

These three pieces form a **vertical slice**: a visitor lands on the website → artists upload music via API → listeners play tracks in the Flutter app.

### What this plan does NOT include (yet)

- Fan support payments (Razorpay) — Phase 1b
- Full auth (email/phone/social) — stubbed or basic JWT first
- AI Music Studio — Phase 3
- Fan clubs, memberships, livestream — Phase 2

Refer to [mvp-scope.md](./mvp-scope.md) for full Phase 1 scope and [roadmap.md](./roadmap.md) for later phases.

---

## 2. Build order & dependencies

```text
Week 1–2                    Week 2–4                    Week 3–5
─────────                   ─────────                   ─────────

┌─────────────┐             ┌─────────────┐             ┌─────────────┐
│  LANDING    │             │  BACKEND    │             │  FLUTTER    │
│  PAGE       │             │  STREAMING  │────────────►│  PLAYER     │
└─────────────┘             └─────────────┘             └─────────────┘
      │                           │                           │
      │  No hard dependency       │  Needs MinIO/S3 + DB      │  Needs stream API
      │  Can start immediately    │  Blocks Flutter playback  │  Consumes backend
      └───────────────────────────┴───────────────────────────┘
```

| Workstream | Depends on | Blocks |
|------------|------------|--------|
| Landing | Nothing | Nothing (can ship independently) |
| Backend streaming | Docker infra (Postgres, MinIO) | Flutter player |
| Flutter player | Backend `GET /tracks/:id/stream` + seed data | Nothing |

**Recommended parallel work after Week 1:**
- Landing page design + pages (independent)
- Backend upload + stream endpoints (critical path)
- Flutter player UI can be built with mock data while backend is in progress

---

## 3. Tech stack (full)

### 3.1 Monorepo

| Layer | Choice | Why |
|-------|--------|-----|
| Repo layout | npm workspaces + standalone Flutter app | Shared TS types in `packages/shared`; Flutter stays separate |
| Package manager | npm 10+ | Already configured |
| Language (web/API) | TypeScript 5.6+ | Type safety across backend + landing |
| Language (mobile) | Dart 3.2+ | Flutter requirement |

### 3.2 Landing page (`apps/landing`)

| Category | Technology | Version |
|----------|------------|---------|
| Framework | **Next.js** (App Router) | 14.x |
| UI | **React** | 18.x |
| Styling | **Tailwind CSS** | 3.x |
| Fonts | **next/font** (Inter or similar) | built-in |
| Icons | **Lucide React** | latest |
| Animations | **Framer Motion** (optional, hero only) | 11.x |
| Forms | **React Hook Form** + **Zod** | waitlist/artist signup |
| Analytics | **Vercel Analytics** or Plausible | post-launch |
| Hosting | **Vercel** | recommended |

**Not using (MVP):** CMS, i18n framework, auth — static/marketing only.

### 3.3 Backend streaming (`apps/backend`)

| Category | Technology | Version |
|----------|------------|---------|
| Runtime | **Node.js** | 20 LTS |
| Framework | **Express** | 4.x |
| ORM | **Prisma** | 5.x |
| Database | **PostgreSQL** | 16 |
| Object storage | **MinIO** (local) / **AWS S3** or **Cloudflare R2** (prod) | — |
| S3 SDK | **@aws-sdk/client-s3** + **@aws-sdk/s3-request-presigner** | 3.x |
| File upload | **multer** (multipart) | 1.x |
| Audio metadata | **music-metadata** | 11.x (duration, format) |
| Cache | **Redis** | 7.x (optional Phase 1) |
| Auth (later) | **jsonwebtoken** + **bcrypt** | Phase 1b |
| Validation | **Zod** | 3.x |
| Logging | **pino** | 9.x |
| API docs | **Scalar** or **Swagger** (optional) | dev only |

**Streaming approach (MVP):**

```text
Option A (recommended for MVP): Proxy stream through API
  Client → GET /tracks/:id/stream (Range header)
         → Backend reads byte range from S3/MinIO
         → Returns 206 Partial Content

Option B (production scale): Redirect to signed URL
  Client → GET /tracks/:id/stream
         → 302 redirect to pre-signed S3 URL (15 min TTL)
         → Client streams directly from CDN
```

Start with **Option A** for simpler debugging; migrate to **Option B** before production scale.

### 3.4 Flutter player (`apps/mobile`)

| Category | Technology | Version |
|----------|------------|---------|
| Framework | **Flutter** | 3.16+ |
| State management | **Riverpod** | 2.x |
| HTTP client | **Dio** | 5.x |
| Routing | **go_router** | 14.x |
| Audio playback | **just_audio** | 0.9.x |
| Background audio | **audio_service** | 0.18.x (Phase 1b) |
| Image loading | **cached_network_image** | 3.x |
| Local storage | **shared_preferences** | 2.x |
| JSON models | **freezed** + **json_serializable** (optional) | codegen |

**Platform targets (MVP):** Android + iOS. Web/desktop later.

### 3.5 Shared & infrastructure

| Component | Technology |
|-----------|------------|
| Shared types | `packages/shared` (TypeScript) |
| Local infra | Docker Compose: Postgres, MinIO, Redis |
| CI (later) | GitHub Actions |
| Backend hosting | Railway / Render / AWS ECS |
| Storage prod | Cloudflare R2 or AWS S3 (`ap-south-1`) |
| CDN (later) | Cloudflare in front of R2 |

---

## 4. Workstream 1 — Landing page

### 4.1 Goals

- Communicate creator-first positioning (not "free Spotify")
- Drive two CTAs: **Get the app** (listeners) and **Join as artist** (creators)
- Fast, mobile-first, India-aware copy (₹ examples, indie/regional music angle)
- SEO-ready metadata for launch

### 4.2 Pages & routes

| Route | Page | Priority |
|-------|------|----------|
| `/` | Home — hero, pillars, social proof, CTAs | P0 |
| `/artists` | For creators — upload, earn, analytics story | P0 |
| `/about` | Mission, philosophy, team placeholder | P1 |
| `/waitlist` | Email capture for early access | P1 |
| `/privacy` | Privacy policy stub | P1 |
| `/terms` | Terms of service stub | P1 |

### 4.3 Page structure — Home (`/`)

```text
┌────────────────────────────────────────────────────────────┐
│  NAV: Logo | Listen | Support | Create | [Get App] [Artists]│
├────────────────────────────────────────────────────────────┤
│  HERO                                                       │
│  "Music is free. Artists aren't."                          │
│  Subhead + dual CTA buttons                                 │
│  [App mockup / waveform visual]                             │
├────────────────────────────────────────────────────────────┤
│  THREE PILLARS (Listen · Support · Create)                  │
├────────────────────────────────────────────────────────────┤
│  HOW IT WORKS (4-step flow)                                 │
│  Discover → Play free → Follow → Support ₹                  │
├────────────────────────────────────────────────────────────┤
│  FOR ARTISTS (teaser + link to /artists)                   │
├────────────────────────────────────────────────────────────┤
│  DISCOVERY ANGLE                                            │
│  "Discover tomorrow's artists before everyone else"         │
├────────────────────────────────────────────────────────────┤
│  FINAL CTA + waitlist email                                 │
├────────────────────────────────────────────────────────────┤
│  FOOTER: About | Privacy | Terms | Social                   │
└────────────────────────────────────────────────────────────┘
```

### 4.4 Component architecture

```text
apps/landing/src/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata
│   ├── page.tsx                # Home
│   ├── artists/page.tsx
│   ├── about/page.tsx
│   ├── waitlist/page.tsx
│   ├── privacy/page.tsx
│   └── terms/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── Pillars.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── ArtistTeaser.tsx
│   │   └── FinalCta.tsx
│   ├── artists/
│   │   ├── ArtistHero.tsx
│   │   ├── FeatureGrid.tsx
│   │   └── UploadFlow.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Section.tsx
│       └── WaitlistForm.tsx
└── lib/
    └── constants.ts            # Copy, links, preset ₹ amounts
```

### 4.5 Design system

| Token | Value | Usage |
|-------|-------|-------|
| `--mann-dark` | `#0F0F14` | Page background |
| `--mann-surface` | `#1A1A24` | Cards, sections |
| `--mann-primary` | `#7C3AED` | Primary buttons, accents |
| `--mann-secondary` | `#EC4899` | Gradients, highlights |
| Font | Inter (via next/font) | Body + headings |
| Border radius | `12px` cards, `9999px` pills | Consistent rounding |

**Responsive breakpoints:** mobile-first; `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px.

### 4.6 Implementation tasks

| # | Task | Estimate |
|---|------|----------|
| L1 | Extract reusable `Header`, `Footer`, `Button` components | 0.5 day |
| L2 | Build Hero with gradient headline + dual CTAs | 0.5 day |
| L3 | Pillars + How It Works sections | 0.5 day |
| L4 | `/artists` page with upload/earn narrative | 1 day |
| L5 | Waitlist form (client validation; API stub or Formspree) | 0.5 day |
| L6 | SEO: metadata, Open Graph, favicon, sitemap | 0.5 day |
| L7 | `/about`, `/privacy`, `/terms` stubs | 0.5 day |
| L8 | Mobile nav + polish pass | 0.5 day |
| L9 | Deploy to Vercel + custom domain config | 0.5 day |

**Total estimate:** ~5 days

### 4.7 Landing — acceptance criteria

- [ ] Loads in < 2s on 4G (Lighthouse performance > 85)
- [ ] Fully responsive (320px – 1440px)
- [ ] All nav links work; CTAs scroll or route correctly
- [ ] Open Graph preview renders on share
- [ ] Copy reflects creator-first positioning (no "free Spotify" framing)
- [ ] Waitlist form validates email and shows success/error states

---

## 5. Workstream 2 — Backend streaming

### 5.1 Goals

- Artists (or admin seed script) can upload MP3/AAC files with metadata
- Published tracks are queryable via REST API
- Clients can stream audio with **HTTP Range** support (seek/scrub)
- Listen events can be recorded (async, non-blocking)
- Secure: no public bucket listing; storage keys never exposed to client

### 5.2 Architecture

```text
                    UPLOAD FLOW
                    ───────────

  Client                    API                      Storage
    │                        │                           │
    │ POST /tracks           │                           │
    │ (multipart)            │                           │
    ├───────────────────────►│ validate file             │
    │                        │ extract metadata          │
    │                        │ upload to S3/MinIO        │
    │                        ├──────────────────────────►│
    │                        │ save Track row (draft)    │
    │◄───────────────────────┤ return track ID           │
    │                        │                           │
    │ POST /tracks/:id/publish                           │
    ├───────────────────────►│ status → published        │
    │◄───────────────────────┤                           │


                    STREAM FLOW
                    ───────────

  Flutter App               API                      MinIO/S3
    │                        │                           │
    │ GET /tracks/:id/stream │                           │
    │ Range: bytes=0-        │                           │
    ├───────────────────────►│ lookup track              │
    │                        │ GetObject (range)         │
    │                        ├──────────────────────────►│
    │                        │◄──────────────────────────┤
    │◄───────────────────────┤ 206 Partial Content       │
    │ audio/mpeg bytes       │ Content-Range header      │
```

### 5.3 API endpoints (streaming slice)

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/tracks` | artist/admin | Multipart upload: `audio`, `title`, `genre`, `language`, `artwork?` |
| GET | `/tracks/:id` | public | Track metadata JSON |
| GET | `/tracks/:id/stream` | public | Stream audio; honors `Range` header |
| POST | `/tracks/:id/publish` | artist owner | Set status → `published` |
| GET | `/tracks` | public | List published tracks (paginated) |
| GET | `/artists/:id/tracks` | public | Artist's published tracks |
| POST | `/listen-events` | optional | `{ trackId, durationPlayed, completionPercentage }` |
| GET | `/home` | public | Discovery sections with track cards |

Full spec: [api-spec.md](./api-spec.md)

### 5.4 Upload validation rules

| Rule | Value |
|------|-------|
| Allowed MIME types | `audio/mpeg`, `audio/mp3`, `audio/aac`, `audio/mp4`, `audio/x-m4a` |
| Max file size | 50 MB (MVP) |
| Required fields | `title`, `genre`, `language`, `creationType`, `rightsDeclaration` |
| Artwork | Optional; JPEG/PNG/WebP; max 5 MB |
| Storage path | `audio/{artistId}/{trackId}/{filename}` |
| On upload | Status = `draft`; extract `durationSeconds` via `music-metadata` |

### 5.5 Streaming implementation detail

**Endpoint:** `GET /api/v1/tracks/:id/stream`

**Request headers (from client):**
```http
GET /api/v1/tracks/abc-123/stream HTTP/1.1
Range: bytes=0-
Accept: */*
```

**Response (full file, no range):**
```http
HTTP/1.1 200 OK
Content-Type: audio/mpeg
Content-Length: 5242880
Accept-Ranges: bytes
Cache-Control: public, max-age=3600
```

**Response (partial content — seek):**
```http
HTTP/1.1 206 Partial Content
Content-Type: audio/mpeg
Content-Length: 1024
Content-Range: bytes 0-1023/5242880
Accept-Ranges: bytes
```

**Service layer (`src/services/streaming.service.ts`):**

```typescript
// Pseudocode — implement in backend
async function streamTrack(trackId: string, rangeHeader?: string) {
  const track = await prisma.track.findFirst({
    where: { id: trackId, status: 'published' },
  });
  if (!track) throw new NotFoundError();

  const objectSize = await s3.headObject(track.audioStorageKey);
  const { start, end } = parseRange(rangeHeader, objectSize);

  const stream = await s3.getObjectRange(track.audioStorageKey, start, end);
  return { stream, start, end, total: objectSize, contentType: 'audio/mpeg' };
}
```

### 5.6 Backend file structure (streaming slice)

```text
apps/backend/src/
├── index.ts
├── app.ts
├── config/
│   └── index.ts
├── lib/
│   ├── prisma.ts                 # Prisma client singleton
│   ├── s3.ts                     # S3/MinIO client
│   └── errors.ts                 # AppError, NotFound, Validation
├── middleware/
│   ├── error-handler.ts
│   ├── validate.ts               # Zod request validation
│   └── auth.ts                   # JWT (Phase 1b stub)
├── routes/
│   ├── index.ts
│   ├── tracks.routes.ts          # upload, get, stream, publish, list
│   ├── artists.routes.ts
│   ├── discovery.routes.ts       # /home
│   └── listen-events.routes.ts
├── services/
│   ├── track.service.ts          # CRUD, publish
│   ├── upload.service.ts         # multer + S3 put + metadata extract
│   ├── streaming.service.ts      # range parsing + S3 get stream
│   └── listen-event.service.ts
└── scripts/
    └── seed.ts                   # Seed sample tracks for dev
```

### 5.7 Database (streaming-relevant)

Uses existing Prisma schema in `apps/backend/prisma/schema.prisma`. Key fields:

```text
Track
  id, artistId, title, audioStorageKey, artworkUrl
  genre, language, durationSeconds, creationType
  status (draft | published), publishedAt
  playCount
```

Migration command:
```bash
cd apps/backend
npm run db:migrate
```

### 5.8 MinIO bucket setup

```bash
# After docker compose up
# Create bucket via MinIO console (localhost:9001) or mc CLI:
mc alias set local http://localhost:9000 mann mann_dev_secret
mc mb local/mann-audio
mc anonymous set none local/mann-audio   # private bucket
```

### 5.9 Implementation tasks

| # | Task | Estimate |
|---|------|----------|
| B1 | Prisma client + DB migration + seed script | 0.5 day |
| B2 | S3/MinIO client wrapper (`lib/s3.ts`) | 0.5 day |
| B3 | Upload service: multer, validation, metadata extract, S3 put | 1 day |
| B4 | Track CRUD routes: POST/GET/PATCH/POST publish | 1 day |
| B5 | Streaming service: Range header parse + 206 response | 1.5 days |
| B6 | `GET /tracks` list + `GET /home` with track cards | 0.5 day |
| B7 | Listen events endpoint (fire-and-forget) | 0.5 day |
| B8 | Error handling middleware + Zod validation | 0.5 day |
| B9 | Integration tests: upload → publish → stream with Range | 1 day |
| B10 | Seed 5–10 sample tracks for Flutter dev | 0.5 day |

**Total estimate:** ~7 days

### 5.10 Backend — acceptance criteria

- [ ] `POST /tracks` accepts MP3 up to 50 MB; returns track ID
- [ ] `POST /tracks/:id/publish` makes track publicly streamable
- [ ] `GET /tracks/:id/stream` returns `200` for full file
- [ ] `GET /tracks/:id/stream` with `Range: bytes=0-1023` returns `206` with correct `Content-Range`
- [ ] Seek to middle of track works (test with curl + ffplay)
- [ ] Unpublished/draft tracks return `404` on stream
- [ ] Storage keys never appear in API responses
- [ ] `POST /listen-events` records event without blocking stream
- [ ] Seed script populates demo catalogue

### 5.11 cURL test commands

```bash
# Upload (requires artist auth or dev bypass)
curl -X POST http://localhost:4000/api/v1/tracks \
  -F "audio=@song.mp3" \
  -F "title=Midnight Drive" \
  -F "genre=Indie Pop" \
  -F "language=Hindi" \
  -F "creationType=HUMAN" \
  -F "rightsDeclaration=true"

# Publish
curl -X POST http://localhost:4000/api/v1/tracks/{id}/publish

# Stream full
curl -o out.mp3 http://localhost:4000/api/v1/tracks/{id}/stream

# Stream with range (seek simulation)
curl -H "Range: bytes=1000000-" \
  http://localhost:4000/api/v1/tracks/{id}/stream -o partial.mp3
```

---

## 6. Workstream 3 — Flutter player

### 6.1 Goals

- Fetch published tracks from backend API
- Play audio with **play/pause**, **seek**, and **progress display**
- Show mini player persistent across navigation
- Handle loading, buffering, and error states
- Record listen events on track completion / meaningful progress

### 6.2 Architecture

```text
┌─────────────────────────────────────────────────────────────┐
│                        UI LAYER                              │
│  HomeScreen │ TrackList │ MiniPlayer │ FullPlayerSheet       │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                   STATE (Riverpod)                           │
│  playerControllerProvider │ trackListProvider │ apiProvider │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                   DATA LAYER                                 │
│  TrackRepository │ ApiClient (Dio) │ ListenEventService      │
└──────────────────────────────┬──────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────┐
│                   AUDIO (just_audio)                         │
│  AudioPlayer instance │ setUrl(streamUrl) │ seek │ position  │
└─────────────────────────────────────────────────────────────┘
```

### 6.3 Player UX flows

**Flow A — Play from home feed**
```text
Tap track card
  → playerController.load(track)
  → GET /tracks/:id (metadata)
  → setUrl(apiBaseUrl + '/tracks/:id/stream')
  → play()
  → Mini player appears at bottom
```

**Flow B — Seek**
```text
User drags progress slider
  → player.seek(newPosition)
  → just_audio sends Range request automatically
```

**Flow C — Full player**
```text
Tap mini player
  → Open FullPlayerSheet (modal/bottom sheet)
  → Show artwork, title, artist, seek bar, play/pause
```

### 6.4 Flutter file structure

```text
apps/mobile/lib/
├── main.dart
├── core/
│   ├── config/app_config.dart
│   ├── theme/app_theme.dart
│   ├── router/app_router.dart
│   └── network/
│       ├── api_client.dart           # Dio singleton
│       └── api_exception.dart
├── features/
│   ├── home/
│   │   ├── data/track_repository.dart
│   │   ├── providers/home_provider.dart
│   │   └── presentation/
│   │       ├── home_screen.dart
│   │       └── widgets/track_card.dart
│   └── player/
│       ├── data/player_service.dart  # just_audio wrapper
│       ├── providers/player_provider.dart
│       └── presentation/
│           ├── mini_player.dart
│           ├── full_player_sheet.dart
│           └── widgets/seek_bar.dart
└── shared/
    ├── models/
    │   ├── track.dart
    │   └── home_section.dart
    └── widgets/
        └── artwork_image.dart
```

### 6.5 Key providers (Riverpod)

| Provider | Type | Responsibility |
|----------|------|----------------|
| `apiClientProvider` | Provider | Dio with base URL, interceptors |
| `trackRepositoryProvider` | Provider | Fetch tracks, home sections |
| `playerServiceProvider` | Provider | just_audio AudioPlayer lifecycle |
| `playerControllerProvider` | StateNotifier | Current track, isPlaying, position, load/play/pause/seek |
| `homeFeedProvider` | FutureProvider | `GET /home` sections |

### 6.6 Player service (core logic)

```dart
// Pseudocode — apps/mobile/lib/features/player/data/player_service.dart
class PlayerService {
  final AudioPlayer _player = AudioPlayer();

  Stream<Duration> get positionStream => _player.positionStream;
  Stream<Duration?> get durationStream => _player.durationStream;
  Stream<PlayerState> get playerStateStream => _player.playerStateStream;

  Future<void> loadTrack(Track track) async {
    final streamUrl = '${AppConfig.apiBaseUrl}/tracks/${track.id}/stream';
    await _player.setUrl(streamUrl);  // just_audio handles Range/seek
  }

  Future<void> play() => _player.play();
  Future<void> pause() => _player.pause();
  Future<void> seek(Duration position) => _player.seek(position);
  Future<void> dispose() => _player.dispose();
}
```

### 6.7 Stream URL & platform notes

| Platform | Stream URL | Notes |
|----------|------------|-------|
| Android emulator | `http://10.0.2.2:4000/api/v1/...` | Maps to host localhost |
| iOS simulator | `http://localhost:4000/api/v1/...` | Works directly |
| Physical device | `http://<LAN-IP>:4000/api/v1/...` | Same WiFi as dev machine |

Configure via `--dart-define=API_BASE_URL=http://10.0.2.2:4000/api/v1`

**Android cleartext (dev only):** Allow HTTP in `android/app/src/main/AndroidManifest.xml` for local dev.

### 6.8 UI components

**Mini player (persistent bottom bar)**
```text
┌────────────────────────────────────────────────────────────┐
│ [artwork]  Midnight Drive — Arjun     [▶/⏸]  [expand ↑]   │
│            ═══════●──────────────────  1:24 / 3:45         │
└────────────────────────────────────────────────────────────┘
```

**Full player sheet**
```text
┌────────────────────────────────────────────────────────────┐
│                      [large artwork]                        │
│                   Midnight Drive                            │
│                      Arjun                                  │
│            ═══════════●═════════════════                    │
│               1:24              3:45                        │
│                  [⏮]  [▶/⏸]  [⏭]                           │
│              [♡ Save]  [Share]  [Artist →]                  │
└────────────────────────────────────────────────────────────┘
```

### 6.9 Listen events

Send when user completes ≥ 80% of track or on pause after ≥ 30s:

```dart
POST /listen-events
{
  "trackId": "...",
  "durationPlayedSeconds": 180,
  "completionPercentage": 0.85
}
```

Fire asynchronously; do not block playback on failure.

### 6.10 Implementation tasks

| # | Task | Estimate |
|---|------|----------|
| F1 | ApiClient (Dio) + Track/Home models | 0.5 day |
| F2 | TrackRepository + homeFeedProvider | 0.5 day |
| F3 | PlayerService (just_audio wrapper) | 1 day |
| F4 | playerControllerProvider (state + load/play/pause/seek) | 1 day |
| F5 | TrackCard on HomeScreen wired to player | 0.5 day |
| F6 | MiniPlayer widget (persistent overlay) | 1 day |
| F7 | FullPlayerSheet with seek bar | 1 day |
| F8 | Loading/buffering/error UI states | 0.5 day |
| F9 | Listen event posting | 0.5 day |
| F10 | Android/iOS dev config (cleartext, dart-define) | 0.5 day |
| F11 | Manual QA: play, pause, seek, background tab | 0.5 day |

**Total estimate:** ~7 days

### 6.11 Flutter — acceptance criteria

- [ ] Home feed loads tracks from `GET /home`
- [ ] Tapping a track starts playback within 2s on WiFi
- [ ] Mini player shows title, artist, progress, play/pause
- [ ] Seek bar updates in real time; dragging seeks correctly
- [ ] Full player sheet opens from mini player
- [ ] Playback continues when navigating Home → Search tab
- [ ] Error state shown when backend unreachable
- [ ] Works on Android emulator with `10.0.2.2` API URL
- [ ] Listen event sent after meaningful playback

---

## 7. Integration & end-to-end flow

### 7.1 Happy path (developer validation)

```text
1. docker compose up -d
2. cd apps/backend && npm run dev
3. npm run seed                    # Creates artist + 5 published tracks
4. curl GET /home                  # Returns track cards with IDs
5. curl GET /tracks/{id}/stream    # Returns audio bytes
6. cd apps/mobile && flutter run
7. Tap track on home → hear audio → seek works
8. Open landing page → messaging aligns with app experience
```

### 7.2 Data contract (track card → player)

Backend `GET /home` section item:
```json
{
  "id": "track-uuid",
  "title": "Midnight Drive",
  "artistName": "Arjun",
  "artistId": "artist-uuid",
  "artworkUrl": "https://...",
  "durationSeconds": 225,
  "creationType": "HUMAN"
}
```

Flutter `Track` model maps 1:1. Stream URL derived client-side:
```
{apiBaseUrl}/tracks/{id}/stream
```

### 7.3 Cross-team checklist

| Check | Owner |
|-------|-------|
| API base URL documented for Android/iOS | Backend |
| CORS allows landing origin (if needed) | Backend |
| Sample seed data with real MP3 files | Backend |
| Track card fields match Flutter model | Shared |
| Landing "Get the app" links to store/test APK | Landing |
| Stream Content-Type matches uploaded format | Backend |

---

## 8. Environment & infrastructure

### 8.1 Local development

```bash
# Terminal 1 — Infrastructure
docker compose up -d

# Terminal 2 — Backend
cd apps/backend
cp .env.example .env
npm run db:migrate
npm run dev

# Terminal 3 — Landing
cd apps/landing
npm run dev

# Terminal 4 — Flutter
cd apps/mobile
flutter run --dart-define=API_BASE_URL=http://10.0.2.2:4000/api/v1
```

### 8.2 Environment variables

**Backend (`apps/backend/.env`)**

| Variable | Example | Required |
|----------|---------|----------|
| `PORT` | `4000` | Yes |
| `DATABASE_URL` | `postgresql://mann:mann_dev@localhost:5432/mann` | Yes |
| `S3_ENDPOINT` | `http://localhost:9000` | Yes |
| `S3_ACCESS_KEY` | `mann` | Yes |
| `S3_SECRET_KEY` | `mann_dev_secret` | Yes |
| `S3_BUCKET` | `mann-audio` | Yes |
| `JWT_SECRET` | random string | Phase 1b |
| `CORS_ORIGIN` | `http://localhost:3000` | Yes |

**Landing (`apps/landing/.env.local`)**

| Variable | Example | Required |
|----------|---------|----------|
| `NEXT_PUBLIC_APP_STORE_URL` | `#` | P1 |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000/api/v1` | Optional |

**Flutter (dart-define)**

| Variable | Example |
|----------|---------|
| `API_BASE_URL` | `http://10.0.2.2:4000/api/v1` |

### 8.3 Production targets (when ready)

| Service | Staging | Production |
|---------|---------|------------|
| Landing | Vercel preview | Vercel + `mann.app` |
| Backend | Railway | AWS/Railway + `api.mann.app` |
| Storage | Cloudflare R2 | R2/S3 `ap-south-1` |
| Database | Neon/Supabase | RDS or managed Postgres |

---

## 9. Testing strategy

### 9.1 Landing

| Type | Tool | Coverage |
|------|------|----------|
| Visual | Manual + Lighthouse | Responsive, a11y, performance |
| Links | Manual click-through | All routes, CTAs |
| Forms | React Testing Library (optional) | Waitlist validation |

### 9.2 Backend

| Type | Tool | Coverage |
|------|------|----------|
| Unit | Vitest | Range parser, commission calc |
| Integration | Supertest + test DB | Upload → publish → stream |
| Stream | curl + ffplay | Range 206, seek mid-file |
| Load (later) | k6 | Concurrent streams |

**Critical stream test:**
```typescript
it('returns 206 for range request', async () => {
  const res = await request(app)
    .get(`/api/v1/tracks/${trackId}/stream`)
    .set('Range', 'bytes=0-1023');
  expect(res.status).toBe(206);
  expect(res.headers['content-range']).toMatch(/bytes 0-1023\/\d+/);
});
```

### 9.3 Flutter

| Type | Tool | Coverage |
|------|------|----------|
| Unit | flutter test | PlayerController logic |
| Widget | flutter test | MiniPlayer, SeekBar |
| Integration | integration_test | Play track E2E (with mock server) |
| Manual | Real device | Seek, background, network errors |

---

## 10. Deployment plan

### Phase A — Internal demo (after all 3 workstreams)

| Component | Action |
|-----------|--------|
| Backend | Deploy to Railway; run migrations; seed staging DB |
| MinIO → R2 | Migrate bucket; update env vars |
| Landing | Deploy to Vercel; point `mann.app` |
| Flutter | Internal TestFlight / Firebase App Distribution APK |

### Phase B — Public beta

- Landing waitlist goes live
- Backend rate limiting on upload/stream
- Flutter public beta on Play Store (internal track)

---

## 11. Timeline & milestones

Assuming **1 developer full-time** (adjust for team size):

```text
Week 1
├── Landing: Header, Hero, Pillars, Footer (L1–L3)
└── Backend: DB, S3 client, upload endpoint (B1–B3)

Week 2
├── Landing: /artists, waitlist, deploy (L4–L9)  ✅ Landing MVP
└── Backend: stream endpoint, publish, list (B4–B6)

Week 3
├── Backend: listen events, tests, seed (B7–B10)  ✅ Backend MVP
└── Flutter: ApiClient, PlayerService (F1–F4)

Week 4
├── Flutter: MiniPlayer, FullPlayer, home integration (F5–F8)
└── Integration testing (Section 7)

Week 5
├── Flutter: listen events, platform config, QA (F9–F11)  ✅ Flutter MVP
├── Bug fixes across all three
└── Internal demo / stakeholder review
```

### Milestones

| Milestone | Date (target) | Deliverable |
|-----------|---------------|-------------|
| M1 — Landing live | End Week 2 | Public URL with core pages |
| M2 — Stream works | End Week 3 | curl + ffplay can seek |
| M3 — App plays music | End Week 5 | Flutter E2E playback |
| M4 — Vertical slice demo | End Week 5 | Landing → API → App demo video |

**Total duration:** ~5 weeks (1 dev) | ~3 weeks (2 devs in parallel)

---

## 12. Acceptance criteria

### Overall vertical slice

The implementation is **complete** when:

1. Landing page is deployed and explains Listen · Support · Create
2. At least 5 tracks are seeded in backend and streamable with Range support
3. Flutter app loads home feed from API and plays any track with seek
4. A demo can be recorded: website → app → play song → seek → pause

### Quality bar

| Metric | Target |
|--------|--------|
| Stream startup time | < 2s on WiFi |
| Seek latency | < 500ms |
| Landing Lighthouse performance | > 85 |
| API stream uptime (staging) | 99%+ during demo period |
| Crash-free Flutter sessions | 100% in demo flows |

---

## 13. Risks & decisions log

| # | Risk | Mitigation | Decision |
|---|------|------------|----------|
| R1 | Flutter can't reach localhost on device | Document `10.0.2.2` / LAN IP; dart-define | Use dart-define for API URL |
| R2 | just_audio Range handling quirks | Test early on Android + iOS | Proxy stream through API (Option A) |
| R3 | Large MP3 uploads timeout | 50 MB limit; multer limits; chunked upload later | 50 MB cap for MVP |
| R4 | MinIO config errors | Document bucket setup in getting-started | Private bucket, no public ACL |
| R5 | Scope creep (payments, auth) | Strict MVP scope in this doc | Defer Razorpay to Phase 1b |
| R6 | No real artist content at launch | Seed script with royalty-free samples | Use seed + manual uploads |

### Decisions made

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-09-12 | Build order: Landing → Backend → Flutter | User priority; landing unblocks marketing while backend is built |
| 2026-09-12 | Express over Fastify | Already scaffolded; team familiarity |
| 2026-09-12 | just_audio over audioplayers | Better Range/seek support |
| 2026-09-12 | Proxy stream (Option A) for MVP | Easier debug; migrate to signed URLs pre-scale |
| 2026-09-12 | Riverpod over Bloc | Already in pubspec; simpler for player state |

---

## Related documents

| Document | Purpose |
|----------|---------|
| [vision.md](./vision.md) | Product vision & principles |
| [mvp-scope.md](./mvp-scope.md) | Full Phase 1 feature list |
| [architecture.md](./architecture.md) | System architecture |
| [api-spec.md](./api-spec.md) | Complete REST API |
| [data-model.md](./data-model.md) | Database schema |
| [getting-started.md](./getting-started.md) | Dev environment setup |
| [roadmap.md](./roadmap.md) | Phases 2–4 |

---

*This is a living document. Update task estimates and acceptance criteria as implementation progresses.*
