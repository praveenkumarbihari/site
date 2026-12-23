# Mann — API Specification (v1)

Base URL: `https://api.mann.app/v1` (local: `http://localhost:4000/api/v1`)

All authenticated endpoints require: `Authorization: Bearer <access_token>`

## Auth

| Method | Path | Description |
|--------|------|-------------|
| POST | `/auth/register` | Register user (email/phone + password) |
| POST | `/auth/login` | Login, returns access + refresh tokens |
| POST | `/auth/refresh` | Refresh access token |
| POST | `/auth/logout` | Invalidate refresh token |
| GET | `/auth/me` | Current user profile |

## Users & onboarding

| Method | Path | Description |
|--------|------|-------------|
| PATCH | `/users/me` | Update profile |
| POST | `/users/me/onboarding` | Set languages, genres, preferences |

## Artists

| Method | Path | Description |
|--------|------|-------------|
| POST | `/artists` | Create artist profile (upgrade account) |
| GET | `/artists/:id` | Public artist profile |
| PATCH | `/artists/:id` | Update artist profile (owner only) |
| GET | `/artists/:id/tracks` | Artist's published tracks |
| GET | `/artists/:id/analytics` | Dashboard metrics (owner only) |
| POST | `/artists/:id/follow` | Follow artist |
| DELETE | `/artists/:id/follow` | Unfollow artist |

## Tracks

| Method | Path | Description |
|--------|------|-------------|
| GET | `/tracks/:id` | Track metadata |
| GET | `/tracks/:id/stream` | Stream audio (range requests supported) |
| POST | `/tracks` | Upload track (multipart: audio + metadata) |
| PATCH | `/tracks/:id` | Update metadata |
| POST | `/tracks/:id/publish` | Publish track |
| DELETE | `/tracks/:id` | Unpublish / delete (owner) |
| POST | `/tracks/:id/save` | Save to library |
| DELETE | `/tracks/:id/save` | Remove from library |

## Discovery & search

| Method | Path | Description |
|--------|------|-------------|
| GET | `/home` | Home feed sections |
| GET | `/discover/rising-artists` | Rising artists list |
| GET | `/discover/new-this-week` | Recent releases |
| GET | `/search?q=` | Search songs, artists, albums |

## Library

| Method | Path | Description |
|--------|------|-------------|
| GET | `/library/saved-tracks` | User's saved tracks |
| GET | `/library/following` | Followed artists |

## Listen events

| Method | Path | Description |
|--------|------|-------------|
| POST | `/listen-events` | Record play event (track_id, duration, completion %) |

## Support (payments)

| Method | Path | Description |
|--------|------|-------------|
| POST | `/support/initiate` | Start support payment `{ artist_id, amount, message? }` |
| POST | `/support/confirm` | Confirm after payment gateway callback |
| GET | `/support/history` | User's support history |
| GET | `/artists/:id/support/summary` | Artist support totals (owner) |

## Response format

```json
{
  "success": true,
  "data": { },
  "meta": { "page": 1, "limit": 20, "total": 100 }
}
```

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable message"
  }
}
```

## Key DTOs

### Track
```typescript
{
  id: string;
  artistId: string;
  title: string;
  artworkUrl: string;
  genre: string;
  language: string;
  durationSeconds: number;
  creationType: "HUMAN" | "AI" | "HYBRID";
  publishedAt: string;
}
```

### Support initiate response
```typescript
{
  transactionId: string;
  amount: number;
  platformFee: number;
  artistAmount: number;
  paymentOrderId: string;  // gateway-specific
}
```

## Streaming headers

```
GET /tracks/:id/stream
Accept-Ranges: bytes
Content-Type: audio/mpeg
Content-Range: bytes 0-1023/5242880  (when Range requested)
```
