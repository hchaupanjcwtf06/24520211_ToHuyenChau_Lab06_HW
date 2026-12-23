import express from 'express';
import { errorHandler } from './errors';
export function createApp() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_req, res) => { res.json({ status: 'ok' }); });
  app.use(errorHandler);
  return app;
}
