import { Router, Request, Response, NextFunction } from 'express';
import { TrackStatus } from '../lib/constants';
import { prisma } from '../lib/prisma';
import { NotFoundError } from '../lib/errors';
import { toTrackDto } from '../services/track.service';

export const artistsRouter = Router();

artistsRouter.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const artist = await prisma.artist.findUnique({
      where: { id: req.params.id },
    });
    if (!artist) throw new NotFoundError('Artist not found');

    res.json({
      success: true,
      data: {
        id: artist.id,
        artistName: artist.artistName,
        bio: artist.bio,
        profileImageUrl: artist.profileImageUrl ?? '',
        followerCount: artist.followerCount,
        listenerCount: artist.listenerCount,
        location: artist.location,
      },
    });
  } catch (err) {
    next(err);
  }
});

artistsRouter.get('/:id/tracks', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const artist = await prisma.artist.findUnique({ where: { id: req.params.id } });
    if (!artist) throw new NotFoundError('Artist not found');

    const tracks = await prisma.track.findMany({
      where: { artistId: artist.id, status: TrackStatus.PUBLISHED },
      include: { artist: true },
      orderBy: { publishedAt: 'desc' },
    });

    res.json({ success: true, data: tracks.map(toTrackDto) });
  } catch (err) {
    next(err);
  }
});
