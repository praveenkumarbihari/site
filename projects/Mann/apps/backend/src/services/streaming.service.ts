import { TrackStatus } from '../lib/constants';
import { prisma } from '../lib/prisma';
import { getObjectRange, headObject } from '../lib/storage';
import { parseRangeHeader } from '../lib/range';
import { NotFoundError } from '../lib/errors';

export async function streamTrack(trackId: string, rangeHeader?: string) {
  const track = await prisma.track.findFirst({
    where: { id: trackId, status: TrackStatus.PUBLISHED },
  });

  if (!track) throw new NotFoundError('Track not found or not published');

  const totalSize = await headObject(track.audioStorageKey);
  const parsedRange = parseRangeHeader(rangeHeader, totalSize);

  const start = parsedRange?.start ?? 0;
  const end = parsedRange?.end ?? totalSize - 1;
  const chunkSize = end - start + 1;

  const { stream, contentType } = await getObjectRange(
    track.audioStorageKey,
    start,
    end,
  );

  return {
    stream,
    contentType,
    start,
    end,
    totalSize,
    chunkSize,
    isPartial: parsedRange !== null,
  };
}
