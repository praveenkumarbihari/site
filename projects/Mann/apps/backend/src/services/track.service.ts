import { prisma } from '../lib/prisma';
import { NotFoundError } from '../lib/errors';
import { TrackStatus } from '../lib/constants';

export function toTrackDto(
  track: {
    id: string;
    artistId: string;
    title: string;
    artworkUrl: string | null;
    genre: string;
    language: string;
    durationSeconds: number;
    creationType: string;
    status?: string;
    publishedAt: Date | null;
    artist?: { artistName: string };
  },
) {
  return {
    id: track.id,
    artistId: track.artistId,
    artistName: track.artist?.artistName ?? '',
    title: track.title,
    artworkUrl: track.artworkUrl ?? '',
    genre: track.genre,
    language: track.language,
    durationSeconds: track.durationSeconds,
    creationType: track.creationType,
    status: track.status ?? 'draft',
    publishedAt: track.publishedAt?.toISOString() ?? null,
  };
}

export async function getPublishedTrack(id: string) {
  const track = await prisma.track.findFirst({
    where: { id, status: TrackStatus.PUBLISHED },
    include: { artist: true },
  });
  if (!track) throw new NotFoundError('Track not found');
  return track;
}

export async function getTrackById(id: string) {
  const track = await prisma.track.findUnique({
    where: { id },
    include: { artist: true },
  });
  if (!track) throw new NotFoundError('Track not found');
  return track;
}

export async function listPublishedTracks(limit = 20, offset = 0) {
  const tracks = await prisma.track.findMany({
    where: { status: TrackStatus.PUBLISHED },
    include: { artist: true },
    orderBy: { publishedAt: 'desc' },
    take: limit,
    skip: offset,
  });
  return tracks.map(toTrackDto);
}

export async function publishTrack(id: string) {
  const track = await getTrackById(id);
  return prisma.track.update({
    where: { id },
    data: {
      status: TrackStatus.PUBLISHED,
      publishedAt: track.publishedAt ?? new Date(),
    },
    include: { artist: true },
  });
}

export async function getHomeSections() {
  const tracks = await listPublishedTracks(12);
  const rising = tracks.slice(0, 4);
  const newest = tracks.slice(0, 6);

  return [
    { id: 'recommended', title: 'Made for you', items: tracks.slice(0, 6) },
    { id: 'rising-artists', title: 'Rising Artists', items: rising },
    { id: 'new-this-week', title: 'New This Week', items: newest },
    { id: 'community-picks', title: 'Community Picks', items: tracks.slice(2, 8) },
  ];
}
