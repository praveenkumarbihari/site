import { prisma } from '../lib/prisma';
import { getPublishedTrack } from './track.service';

export async function recordListenEvent(input: {
  trackId: string;
  userId?: string;
  durationPlayedSeconds: number;
  completionPercentage: number;
}) {
  const track = await getPublishedTrack(input.trackId);

  await prisma.listenEvent.create({
    data: {
      trackId: input.trackId,
      artistId: track.artistId,
      userId: input.userId ?? null,
      durationPlayedSeconds: input.durationPlayedSeconds,
      completionPercentage: input.completionPercentage,
    },
  });

  await prisma.track.update({
    where: { id: input.trackId },
    data: { playCount: { increment: 1 } },
  });
}
