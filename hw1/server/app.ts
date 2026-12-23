import express from 'express';
import { errorHandler } from './errors';
import { firebaseGuard, type TokenVerifier } from './auth';
import type { Identity } from './auth';
import { signRequestSchema } from '../shared/contracts';
import { createSignature } from './media';
export function createApp(verify?: TokenVerifier, sign = createSignature) {
  const app = express();
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_req, res) => { res.json({ status: 'ok' }); });
  app.get('/api/v2/session', firebaseGuard(verify), (_req, res) => { res.json(res.locals.identity); });
  app.use('/api/v2', (req, res, next) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return firebaseGuard(verify)(req, res, next);
    next();
  });
  app.post('/api/v2/media/sign', (req, res) => {
    signRequestSchema.parse(req.body);
    const identity = res.locals.identity as Identity;
    res.set('Cache-Control', 'no-store').json(sign(identity.uid));
  });
  app.use(errorHandler);
  return app;
}
