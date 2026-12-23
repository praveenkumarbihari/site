import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { requireAdmin } from '../middleware/auth';
import { config } from '../config';
import { ValidationError } from '../lib/errors';
import { CreationType } from '../lib/constants';
import {
  getDashboardStats,
  listUsers,
  updateUser,
  createUser,
  listArtists,
  createArtist,
  listAllTracks,
  adminUploadTrack,
  adminPublishTrack,
  adminUpdateTrackStatus,
  adminDeleteTrack,
} from '../services/admin.service';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: config.upload.maxAudioBytes },
});

export const adminRouter = Router();
adminRouter.use(requireAdmin);

adminRouter.get('/dashboard', async (_req, res, next) => {
  try {
    const stats = await getDashboardStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
});

adminRouter.get('/users', async (req, res, next) => {
  try {
    const page = parseInt(String(req.query.page ?? '1'), 10);
    const limit = parseInt(String(req.query.limit ?? '20'), 10);
    const search = req.query.search as string | undefined;
    const data = await listUsers(page, limit, search);
    res.json({ success: true, data });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/users', async (req, res, next) => {
  try {
    const schema = z.object({
      email: z.string().email(),
      name: z.string().min(1),
      password: z.string().min(6),
      role: z.string().optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError(parsed.error.errors[0].message);
    const user = await createUser(parsed.data);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/users/:id', async (req, res, next) => {
  try {
    const schema = z.object({
      name: z.string().min(1).optional(),
      role: z.string().optional(),
      isActive: z.boolean().optional(),
      password: z.string().min(6).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError(parsed.error.errors[0].message);
    const user = await updateUser(req.params.id, parsed.data);
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
});

adminRouter.get('/artists', async (_req, res, next) => {
  try {
    const artists = await listArtists();
    res.json({ success: true, data: artists });
  } catch (err) {
    next(err);
  }
});

adminRouter.post('/artists', async (req, res, next) => {
  try {
    const schema = z.object({
      userId: z.string().uuid().optional(),
      email: z.string().email().optional(),
      password: z.string().min(6).optional(),
      name: z.string().optional(),
      artistName: z.string().min(1),
      bio: z.string().optional(),
      location: z.string().optional(),
      genres: z.array(z.string()).optional(),
      languages: z.array(z.string()).optional(),
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError(parsed.error.errors[0].message);
    const artist = await createArtist(parsed.data);
    res.status(201).json({ success: true, data: artist });
  } catch (err) {
    next(err);
  }
});

adminRouter.get('/tracks', async (req, res, next) => {
  try {
    const page = parseInt(String(req.query.page ?? '1'), 10);
    const limit = parseInt(String(req.query.limit ?? '20'), 10);
    const status = req.query.status as string | undefined;
    const data = await listAllTracks(page, limit, status);
    res.json({ success: true, data });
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
  publish: z
    .string()
    .optional()
    .transform((v) => v === 'true' || v === '1'),
});

adminRouter.post(
  '/tracks/upload',
  upload.single('audio'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) throw new ValidationError('Audio file is required');

      const parsed = uploadSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new ValidationError(parsed.error.errors.map((e) => e.message).join(', '));
      }

      let track = await adminUploadTrack({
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

      if (parsed.data.publish) {
        track = await adminPublishTrack(track.id);
      }

      res.status(201).json({ success: true, data: track });
    } catch (err) {
      next(err);
    }
  },
);

adminRouter.post('/tracks/:id/publish', async (req, res, next) => {
  try {
    const track = await adminPublishTrack(req.params.id);
    res.json({ success: true, data: track });
  } catch (err) {
    next(err);
  }
});

adminRouter.patch('/tracks/:id/status', async (req, res, next) => {
  try {
    const schema = z.object({ status: z.string() });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('status is required');
    const track = await adminUpdateTrackStatus(req.params.id, parsed.data.status);
    res.json({ success: true, data: track });
  } catch (err) {
    next(err);
  }
});

adminRouter.delete('/tracks/:id', async (req, res, next) => {
  try {
    const result = await adminDeleteTrack(req.params.id);
    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
});
