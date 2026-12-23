import { Request, Response, NextFunction } from 'express';
import { AppError } from '../lib/errors';
import { config } from '../config';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err.message === 'File too large') {
    res.status(400).json({
      success: false,
      error: { code: 'VALIDATION_ERROR', message: 'Audio file exceeds 50 MB limit' },
    });
    return;
  }

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      success: false,
      error: { code: err.code, message: err.message },
    });
    return;
  }

  console.error(err);
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: config.nodeEnv === 'development' ? err.message : 'Internal server error',
    },
  });
}
