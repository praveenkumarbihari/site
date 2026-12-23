import { Router, Request, Response } from 'express';
import { SUPPORT_PRESET_AMOUNTS_INR } from '@mann/shared';
import { getHomeSections } from '../services/track.service';
import { tracksRouter } from './tracks.routes';
import { listenEventsRouter } from './listen-events.routes';
import { artistsRouter } from './artists.routes';
import { authRouter } from './auth.routes';
import { adminRouter } from './admin.routes';

export const apiRouter = Router();

apiRouter.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: { name: 'Mann API', version: 'v1' },
  });
});

apiRouter.get('/home', async (_req, res, next) => {
  try {
    const sections = await getHomeSections();
    res.json({ success: true, data: { sections } });
  } catch (err) {
    next(err);
  }
});

apiRouter.get('/support/presets', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: { amountsInr: SUPPORT_PRESET_AMOUNTS_INR, currency: 'INR' },
  });
});

apiRouter.use('/auth', authRouter);
apiRouter.use('/admin', adminRouter);
apiRouter.use('/tracks', tracksRouter);
apiRouter.use('/artists', artistsRouter);
apiRouter.use('/listen-events', listenEventsRouter);
