import express from 'express';
import { errorHandler } from './errors';
import { firebaseGuard, type TokenVerifier } from './auth';
import type { Identity } from './auth';
import { createPostSchema, signRequestSchema, postsSchema } from '../shared/contracts';
import { createSignature } from './media';
import { mongoPosts, verifyMedia, type PostRepository, type MediaValidator } from './posts';
import { publishPost, type PostPublisher } from './realtime';
import { securityHeaders, mutationLimit } from './security';
export function createApp(verify?: TokenVerifier, sign = createSignature, posts: PostRepository = mongoPosts, validateMedia: MediaValidator = verifyMedia, publish: PostPublisher = publishPost) {
  const app = express();
  securityHeaders(app);
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_req, res) => { res.json({ status: 'ok' }); });
  app.get('/api/v2/session', firebaseGuard(verify), (_req, res) => { res.json(res.locals.identity); });
  app.get('/api/v2/posts', async (_req, res) => { res.json(postsSchema.parse(await posts.list())); });
  app.use('/api/v2', (req, res, next) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return firebaseGuard(verify)(req, res, next);
    next();
  });
  const limit = mutationLimit();
  app.use('/api/v2', (req, res, next) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) return limit(req, res, next);
    next();
  });
  app.post('/api/v2/media/sign', (req, res) => {
    signRequestSchema.parse(req.body);
    const identity = res.locals.identity as Identity;
    res.set('Cache-Control', 'no-store').json(sign(identity.uid));
  });
  app.post('/api/v2/posts', async (req, res) => {
    const input = createPostSchema.parse(req.body);
    const identity = res.locals.identity as Identity;
    await validateMedia(input.mediaUrl, identity.uid);
    const result = await posts.insert(input, identity);
    // Explicit application event adapter: publish only inserts made through this API,
    // after MongoDB commit. Direct database writes do not produce events.
    if (result.inserted) {
      try { await publish(result.post); }
      catch { console.warn('Realtime publish unavailable; the post remains saved. Reload to recover.'); }
    }
    res.status(result.inserted ? 201 : 200).json(result.post);
  });
  app.use(errorHandler);
  return app;
}
