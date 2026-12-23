# Mann — MVP Scope (Phase 1)

## Objective

Answer one question:

> **Will listeners discover independent artists and voluntarily support them?**

## Listener MVP

### Authentication & onboarding
- Email / phone / social login
- Language, genre, optional artist preferences

### Home feed
Sections: Recommended, New This Week, Rising Artists, Trending Near You, Community Picks

### Search
- Songs, artists, albums

### Music player
- Play/pause, seek, next/previous, queue
- Like, save, share, artist shortcut

### Artist profile
- Image, bio, songs, followers, listeners
- Follow CTA, Support CTA

### Follow
- Follow / unfollow artists

## Artist MVP

### Onboarding
- Artist account type, genres, languages, location, bio
- KYC / payout verification before withdrawals

### Upload & publish
```
Upload → Metadata → Rights declaration → Content checks → Preview → Publish
```

Required metadata: audio file, title, artwork, genre, language, creation type (HUMAN/AI/HYBRID), rights declaration

### Dashboard (basic analytics)
- Total plays, unique listeners, followers, saves, shares
- Support amount, supporters, top songs, listener growth, earnings

## Monetization MVP

### Direct artist support
- Preset amounts: ₹10, ₹25, ₹50, ₹100 + custom
- Optional message
- Transparent commission split on confirmation
- Transaction states: INITIATED → PROCESSING → SUCCESS | FAILED | CANCELLED | REFUNDED | DISPUTED

## Feature priority matrix

| Priority | Features |
|----------|----------|
| **P0 — Must have** | Auth, onboarding, catalogue, streaming, search, artist profiles, follow, upload, publish, support, payments, dashboard, basic analytics, moderation, rights declarations |
| **P1 — Should have** | Playlists, recommendations, rising artists, music stories, fan clubs, posts, memberships, livestream |
| **P2 — Could have** | Super Chat, AI Studio, AI mastering, remix marketplace, licensing |
| **P3 — Later** | Ticketing, merchandise, B2B AI music, sync marketplace |

## Explicit non-goals (MVP)

- Major label catalogue acquisition
- Fan clubs, memberships, livestreams
- AI Music Studio
- Licensing / sync marketplace
- Ticketing / merchandise
- Pay-to-win discovery ranking

## Success funnels

### Listener
```
Open → Onboard → Discover → Play → Artist page → Follow → Support → Payment
```

### Creator
```
Signup → Profile → Upload → Publish → First listener → First follower → First support
```

## Activation events

- **Listener activated:** onboarding complete + meaningful listen + follow/save/support
- **Creator activated:** profile complete + track published + first listener + first fan action
