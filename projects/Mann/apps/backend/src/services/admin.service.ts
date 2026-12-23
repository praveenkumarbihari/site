import { prisma } from '../lib/prisma';
import { NotFoundError, ValidationError } from '../lib/errors';
import { hashPassword } from './auth.service';
import { TrackStatus, UserRole } from '../lib/constants';
import { uploadTrack } from './upload.service';
import { publishTrack, toTrackDto } from './track.service';
import { deleteObject } from '../lib/storage';

export async function getDashboardStats() {
  const [users, artists, tracks, publishedTracks, listenEvents, plays] = await Promise.all([
    prisma.user.count(),
    prisma.artist.count(),
    prisma.track.count(),
    prisma.track.count({ where: { status: TrackStatus.PUBLISHED } }),
    prisma.listenEvent.count(),
    prisma.track.aggregate({ _sum: { playCount: true } }),
  ]);

  return {
    users,
    artists,
    tracks,
    publishedTracks,
    listenEvents,
    totalPlays: plays._sum.playCount ?? 0,
  };
}

export async function listUsers(page = 1, limit = 20, search?: string) {
  const skip = (page - 1) * limit;
  const where = search
    ? {
        OR: [
          { email: { contains: search } },
          { name: { contains: search } },
        ],
      }
    : undefined;

  const [items, total] = await Promise.all([
    prisma.user.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { artist: { select: { id: true, artistName: true } } },
    }),
    prisma.user.count({ where }),
  ]);

  return {
    items: items.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      role: u.role,
      isActive: u.isActive,
      createdAt: u.createdAt.toISOString(),
      artist: u.artist,
    })),
    total,
    page,
    limit,
  };
}

export async function updateUser(
  id: string,
  data: { name?: string; role?: string; isActive?: boolean; password?: string },
) {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new NotFoundError('User not found');

  const validRoles = Object.values(UserRole) as string[];
  if (data.role && !validRoles.includes(data.role)) {
    throw new ValidationError('Invalid role');
  }

  const updated = await prisma.user.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.role !== undefined && { role: data.role }),
      ...(data.isActive !== undefined && { isActive: data.isActive }),
      ...(data.password && { passwordHash: await hashPassword(data.password) }),
    },
    include: { artist: true },
  });

  return {
    id: updated.id,
    email: updated.email,
    name: updated.name,
    role: updated.role,
    isActive: updated.isActive,
    artist: updated.artist,
  };
}

export async function createUser(data: {
  email: string;
  name: string;
  password: string;
  role?: string;
}) {
  const existing = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
  if (existing) throw new ValidationError('Email already registered');

  const user = await prisma.user.create({
    data: {
      email: data.email.toLowerCase(),
      name: data.name,
      passwordHash: await hashPassword(data.password),
      role: data.role ?? UserRole.LISTENER,
      preferredLanguages: '[]',
      preferredGenres: '[]',
    },
  });

  return { id: user.id, email: user.email, name: user.name, role: user.role };
}

export async function listArtists() {
  const artists = await prisma.artist.findMany({
    include: {
      user: { select: { email: true, name: true } },
      _count: { select: { tracks: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return artists.map((a) => ({
    id: a.id,
    artistName: a.artistName,
    bio: a.bio,
    location: a.location,
    verifiedStatus: a.verifiedStatus,
    trackCount: a._count.tracks,
    userEmail: a.user.email,
  }));
}

export async function createArtist(data: {
  userId?: string;
  email?: string;
  password?: string;
  name?: string;
  artistName: string;
  bio?: string;
  location?: string;
  genres?: string[];
  languages?: string[];
}) {
  let userId = data.userId;

  if (!userId) {
    if (!data.email || !data.password || !data.name) {
      throw new ValidationError('email, password, and name required for new user');
    }
    const user = await createUser({
      email: data.email,
      name: data.name,
      password: data.password,
      role: UserRole.ARTIST,
    });
    userId = user.id;
  } else {
    await prisma.user.update({
      where: { id: userId },
      data: { role: UserRole.ARTIST },
    });
  }

  const artist = await prisma.artist.create({
    data: {
      userId,
      artistName: data.artistName,
      bio: data.bio ?? '',
      location: data.location,
      genres: JSON.stringify(data.genres ?? []),
      languages: JSON.stringify(data.languages ?? []),
    },
  });

  return artist;
}

export async function listAllTracks(page = 1, limit = 20, status?: string) {
  const skip = (page - 1) * limit;
  const where = status ? { status } : undefined;

  const [items, total] = await Promise.all([
    prisma.track.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { artist: true },
    }),
    prisma.track.count({ where }),
  ]);

  return {
    items: items.map(toTrackDto),
    total,
    page,
    limit,
  };
}

export async function adminUploadTrack(input: Parameters<typeof uploadTrack>[0]) {
  const track = await uploadTrack(input);
  return toTrackDto(track);
}

export async function adminPublishTrack(id: string) {
  const track = await publishTrack(id);
  return toTrackDto(track);
}

export async function adminUpdateTrackStatus(id: string, status: string) {
  const track = await prisma.track.findUnique({ where: { id } });
  if (!track) throw new NotFoundError('Track not found');

  const updated = await prisma.track.update({
    where: { id },
    data: {
      status,
      publishedAt: status === TrackStatus.PUBLISHED ? track.publishedAt ?? new Date() : track.publishedAt,
    },
    include: { artist: true },
  });

  return toTrackDto(updated);
}

export async function adminDeleteTrack(id: string) {
  const track = await prisma.track.findUnique({ where: { id } });
  if (!track) throw new NotFoundError('Track not found');

  try {
    await deleteObject(track.audioStorageKey);
  } catch {
    // file may already be missing
  }

  await prisma.track.delete({ where: { id } });
  return { deleted: true };
}
