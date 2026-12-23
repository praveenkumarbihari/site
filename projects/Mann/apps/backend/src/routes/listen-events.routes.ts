import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { recordListenEvent } from '../services/listen-event.service';
import { ValidationError } from '../lib/errors';

export const listenEventsRouter = Router();

const schema = z.object({
  trackId: z.string().uuid(),
  durationPlayedSeconds: z.number().int().min(0),
  completionPercentage: z.number().min(0).max(1),
  userId: z.string().uuid().optional(),
});

listenEventsRouter.post('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError(parsed.error.errors.map((e) => e.message).join(', '));
    }

    await recordListenEvent(parsed.data);

    res.status(201).json({ success: true, data: { recorded: true } });
  } catch (err) {
    next(err);
  }
});
