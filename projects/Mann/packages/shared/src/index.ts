// Shared types and constants for Mann platform
// Used by backend and tooling; Flutter mirrors these in Dart models

export enum UserRole {
  LISTENER = 'listener',
  ARTIST = 'artist',
  ADMIN = 'admin',
}

export enum CreationType {
  HUMAN = 'HUMAN',
  AI = 'AI',
  HYBRID = 'HYBRID',
}

export enum TrackStatus {
  DRAFT = 'draft',
  PROCESSING = 'processing',
  PUBLISHED = 'published',
  UNPUBLISHED = 'unpublished',
}

export enum TransactionStatus {
  INITIATED = 'INITIATED',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  DISPUTED = 'DISPUTED',
}

/** Platform commission on fan support (10% default, configurable) */
export const DEFAULT_SUPPORT_COMMISSION_RATE = 0.1;

/** Preset support amounts in INR */
export const SUPPORT_PRESET_AMOUNTS_INR = [10, 25, 50, 100] as const;

export interface TrackDto {
  id: string;
  artistId: string;
  title: string;
  artworkUrl: string;
  genre: string;
  language: string;
  durationSeconds: number;
  creationType: CreationType;
  publishedAt: string;
}

export interface ArtistDto {
  id: string;
  artistName: string;
  bio: string;
  profileImageUrl: string;
  genres: string[];
  languages: string[];
  followerCount: number;
  listenerCount: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: { code: string; message: string };
  meta?: { page: number; limit: number; total: number };
}
