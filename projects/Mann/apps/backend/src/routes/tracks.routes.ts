import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { CreationType } from '../lib/constants';
import { config } from '../config';
import { uploadTrack } from '../services/upload.service';
import { streamTrack } from '../services/streaming.service';
import { prisma } from '../lib/prisma';
import { TrackStatus } from '../lib/constants';
import {
  getPublishedTrack,
  listPublishedTracks,
  publishTrack,
  toTrackDto,
} from '../services/track.service';
import { ValidationError } from '../lib/errors';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: config.upload.maxAudioBytes },
});

export const tracksRouter = Router();

tracksRouter.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limit = parseInt(String(req.query.limit ?? '50'), 10);
    const offset = parseInt(String(req.query.offset ?? '0'), 10);
    const [tracks, total] = await Promise.all([
      listPublishedTracks(limit, offset),
      prisma.track.count({ where: { status: TrackStatus.PUBLISHED } }),
    ]);
    res.json({
      success: true,
      data: tracks,
      meta: { page: Math.floor(offset / limit) + 1, limit, total, offset },
    });
  } catch (err) {
    next(err);
  }
});

tracksRouter.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const track = await getPublishedTrack(req.params.id);
    res.json({ success: true, data: toTrackDto(track) });
  } catch (err) {
    next(err);
  }
});

tracksRouter.get('/:id/stream', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await streamTrack(req.params.id, req.headers.range);

    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Content-Type', result.contentType);
    res.setHeader('Cache-Control', 'public, max-age=3600');

    if (result.isPartial) {
      res.status(206);
      res.setHeader('Content-Range', `bytes ${result.start}-${result.end}/${result.totalSize}`);
      res.setHeader('Content-Length', result.chunkSize);
    } else {
      res.status(200);
      res.setHeader('Content-Length', result.totalSize);
    }

    result.stream.pipe(res);
  } catch (err) {
    next(err);
  }
});

const uploadSchema = z.object({
  artistId: z.string().uuid(),
  title: z.string().min(1).max(200),
  genre: z.string().min(1),
  language: z.string().min(1),
  creationType: z.enum([CreationType.HUMAN, CreationType.AI, CreationType.HYBRID]),
  rightsDeclaration: z
    .string()
    .transform((v) => v === 'true' || v === '1'),
});

tracksRouter.post(
  '/',
  upload.single('audio'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) throw new ValidationError('Audio file is required');

      const parsed = uploadSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ValidationError(parsed.error.errors.map((e) => e.message).join(', '));
      }

      const track = await uploadTrack({
        artistId: parsed.data.artistId,
        title: parsed.data.title,
        genre: parsed.data.genre,
        language: parsed.data.language,
        creationType: parsed.data.creationType,
        rightsDeclaration: parsed.data.rightsDeclaration,
        audioBuffer: req.file.buffer,
        audioOriginalName: req.file.originalname,
        audioMimeType: req.file.mimetype,
      });

      res.status(201).json({ success: true, data: toTrackDto(track) });
    } catch (err) {
      next(err);
    }
  },
);

tracksRouter.post('/:id/publish', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const track = await publishTrack(req.params.id);
    res.json({ success: true, data: toTrackDto(track) });
  } catch (err) {
    next(err);
  }
});
