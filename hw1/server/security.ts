import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import type { Express, RequestHandler } from 'express';
import { z } from 'zod';
import { HttpError } from './errors';
import type { Identity } from './auth';
export function securityHeaders(app: Express) {
  const origin = z.url().parse(process.env.WEB_ORIGIN ?? 'http://127.0.0.1:5173');
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({
    origin(value, done) { if (!value || value === origin) done(null, true); else done(new HttpError(403, 'Origin not allowed')); },
    methods: ['GET', 'POST', 'OPTIONS'], allowedHeaders: ['Authorization', 'Content-Type'], maxAge: 600
  }));
  app.use('/api', (_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
}
export function mutationLimit(): RequestHandler {
  return rateLimit({
    windowMs: 60000, limit: 20, standardHeaders: 'draft-8', legacyHeaders: false,
    keyGenerator: (_req, res) => (res.locals.identity as Identity).uid,
    message: { error: 'Too many changes. Please wait a minute and try again.' }
  });
}
