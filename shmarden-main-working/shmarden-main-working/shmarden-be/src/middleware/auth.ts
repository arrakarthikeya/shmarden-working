import { Request, Response, NextFunction } from 'express';

export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (typeof authHeader === 'string') {
    const match = authHeader.match(/^Bearer[ _](.+)$/i);
    const token = match?.[1]?.trim();
    if (token === 'mock-token') return next();
  }

  return res.status(401).json({ error: 'Unauthorized' });
};
