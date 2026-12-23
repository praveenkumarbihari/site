# Mann — Data Model

## Entity relationship overview

```text
User ──1:0..1── Artist ──1:N── Track
  │                │
  │                └── SupportTransaction (as recipient)
  ├── Follow ──► Artist
  ├── ListenEvent ──► Track
  └── SupportTransaction (as supporter)
```

## Core tables

### users
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| email | VARCHAR UNIQUE | nullable if phone-only |
| phone | VARCHAR UNIQUE | nullable if email-only |
| password_hash | VARCHAR | |
| name | VARCHAR | |
| role | ENUM | listener, artist, admin |
| preferred_languages | TEXT[] | |
| preferred_genres | TEXT[] | |
| created_at | TIMESTAMPTZ | |
| updated_at | TIMESTAMPTZ | |

### artists
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| user_id | UUID FK → users | unique |
| artist_name | VARCHAR | display name |
| bio | TEXT | |
| profile_image_url | VARCHAR | |
| genres | TEXT[] | |
| languages | TEXT[] | |
| location | VARCHAR | city/region |
| verified_status | ENUM | pending, verified, rejected |
| follower_count | INT | denormalized |
| listener_count | INT | denormalized |
| created_at | TIMESTAMPTZ | |

### tracks
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| artist_id | UUID FK → artists | |
| title | VARCHAR | |
| album_id | UUID FK | nullable |
| audio_storage_key | VARCHAR | S3 key |
| artwork_url | VARCHAR | |
| genre | VARCHAR | |
| language | VARCHAR | |
| duration_seconds | INT | |
| lyrics | TEXT | optional |
| creation_type | ENUM | HUMAN, AI, HYBRID |
| ai_transparency | JSONB | component breakdown |
| rights_status | ENUM | pending, approved, flagged, removed |
| rights_declaration | BOOLEAN | creator confirmed ownership |
| status | ENUM | draft, processing, published, unpublished |
| published_at | TIMESTAMPTZ | nullable |
| play_count | BIGINT | denormalized |
| save_count | INT | denormalized |
| created_at | TIMESTAMPTZ | |

### follows
| Column | Type | Notes |
|--------|------|-------|
| user_id | UUID FK | |
| artist_id | UUID FK | |
| created_at | TIMESTAMPTZ | |
| PK | (user_id, artist_id) | |

### saved_tracks
| Column | Type | Notes |
|--------|------|-------|
| user_id | UUID FK | |
| track_id | UUID FK | |
| created_at | TIMESTAMPTZ | |
| PK | (user_id, track_id) | |

### listen_events
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| user_id | UUID FK | nullable (anonymous) |
| track_id | UUID FK | |
| artist_id | UUID FK | denormalized |
| duration_played_seconds | INT | |
| completion_percentage | DECIMAL | |
| created_at | TIMESTAMPTZ | |

### support_transactions
| Column | Type | Notes |
|--------|------|-------|
| id | UUID PK | |
| supporter_id | UUID FK → users | |
| artist_id | UUID FK → artists | |
| amount_paise | INT | amount in smallest currency unit |
| platform_fee_paise | INT | |
| artist_amount_paise | INT | |
| currency | VARCHAR | INR default |
| status | ENUM | INITIATED, PROCESSING, SUCCESS, FAILED, CANCELLED, REFUNDED, DISPUTED |
| message | TEXT | optional fan message |
| payment_reference | VARCHAR | gateway order/payment id |
| created_at | TIMESTAMPTZ | |
| completed_at | TIMESTAMPTZ | nullable |

### artist_payouts (future)
Ledger for creator withdrawals after KYC verification.

## Enums

```typescript
enum UserRole { LISTENER = 'listener', ARTIST = 'artist', ADMIN = 'admin' }
enum CreationType { HUMAN = 'HUMAN', AI = 'AI', HYBRID = 'HYBRID' }
enum TrackStatus { DRAFT = 'draft', PROCESSING = 'processing', PUBLISHED = 'published', UNPUBLISHED = 'unpublished' }
enum TransactionStatus { INITIATED, PROCESSING, SUCCESS, FAILED, CANCELLED, REFUNDED, DISPUTED }
enum VerifiedStatus { PENDING = 'pending', VERIFIED = 'verified', REJECTED = 'rejected' }
```

## Discovery score (conceptual)

```
DiscoveryScore =
  personal_relevance
+ completion_rate
+ saves
+ repeat_listening
+ follows
+ shares
+ healthy_support_signal
+ momentum
+ community_signal
- spam_fraud_signal
- excessive_exposure_penalty
```

Support must never be the sole or dominant ranking signal.
