# Mann Mobile App (Flutter)

Listener and artist mobile experience for the Mann music platform.

## Setup

```bash
cd apps/mobile
flutter pub get
flutter run
```

## Architecture

```
lib/
├── main.dart
├── core/
│   ├── config/app_config.dart      # API base URL
│   ├── network/api_client.dart     # Dio HTTP client
│   ├── router/app_router.dart      # go_router routes
│   └── theme/app_theme.dart
├── features/
│   ├── auth/
│   ├── home/
│   ├── search/
│   ├── player/
│   ├── artist/
│   ├── library/
│   ├── support/
│   └── creator/                    # Artist upload & dashboard
└── shared/
    ├── models/                     # Track, Artist DTOs
    └── widgets/
```

## MVP screens

| Screen | Route | Status |
|--------|-------|--------|
| Onboarding | `/onboarding` | Scaffold |
| Home | `/` | Scaffold |
| Search | `/search` | Planned |
| Player | overlay | Planned |
| Artist profile | `/artist/:id` | Planned |
| Support modal | modal | Planned |
| Artist dashboard | `/creator/dashboard` | Planned |

## API

Backend: `http://localhost:4000/api/v1` (configure in `app_config.dart`)

See [docs/api-spec.md](../../docs/api-spec.md)

## Key packages

- **flutter_riverpod** — state management
- **dio** — HTTP client
- **go_router** — navigation
- **just_audio** — streaming playback with seek support
