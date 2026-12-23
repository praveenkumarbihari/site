export const TrackStatus = {
  DRAFT: 'draft',
  PROCESSING: 'processing',
  PUBLISHED: 'published',
  UNPUBLISHED: 'unpublished',
} as const;

export const UserRole = {
  LISTENER: 'listener',
  ARTIST: 'artist',
  ADMIN: 'admin',
} as const;

export const CreationType = {
  HUMAN: 'HUMAN',
  AI: 'AI',
  HYBRID: 'HYBRID',
} as const;
