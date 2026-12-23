import path from 'path';
import { parseBuffer } from 'music-metadata';
import { TrackStatus } from '../lib/constants';
import { prisma } from '../lib/prisma';
import { putObject } from '../lib/storage';
import { ValidationError } from '../lib/errors';
import { config } from '../config';

export interface UploadTrackInput {
  artistId: string;
  title: string;
  genre: string;
  language: string;
  creationType: string;
  rightsDeclaration: boolean;
  audioBuffer: Buffer;
  audioOriginalName: string;
  audioMimeType: string;
}

export async function uploadTrack(input: UploadTrackInput) {
  if (!input.rightsDeclaration) {
    throw new ValidationError('Rights declaration is required');
  }

  if (!config.upload.allowedAudioMimes.includes(input.audioMimeType)) {
    throw new ValidationError(`Unsupported audio type: ${input.audioMimeType}`);
  }

  if (input.audioBuffer.length > config.upload.maxAudioBytes) {
    throw new ValidationError('Audio file exceeds 50 MB limit');
  }

  const artist = await prisma.artist.findUnique({ where: { id: input.artistId } });
  if (!artist) throw new ValidationError('Artist not found');

  let durationSeconds = 0;
  try {
    const metadata = await parseBuffer(input.audioBuffer, { mimeType: input.audioMimeType });
    durationSeconds = Math.round(metadata.format.duration ?? 0);
  } catch {
    // duration optional if parse fails
  }

  const track = await prisma.track.create({
    data: {
      artistId: input.artistId,
      title: input.title,
      genre: input.genre,
      language: input.language,
      creationType: input.creationType,
      rightsDeclaration: input.rightsDeclaration,
      durationSeconds,
      audioStorageKey: 'pending',
      status: TrackStatus.DRAFT,
    },
    include: { artist: true },
  });

  const ext = path.extname(input.audioOriginalName) || '.mp3';
  const storageKey = `audio/${input.artistId}/${track.id}${ext}`;

  await putObject(storageKey, input.audioBuffer, input.audioMimeType);

  const updated = await prisma.track.update({
    where: { id: track.id },
    data: { audioStorageKey: storageKey },
    include: { artist: true },
  });

  return updated;
}
