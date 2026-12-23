import request from 'supertest';
import { expect, test, vi } from 'vitest';
import { createApp } from '../server/app';
import { createSignature } from '../server/media';
test('CORS permits configured origin and rejects other browser origins', async () => {
  const app = createApp();
  const allowed = await request(app).options('/api/v2/media/sign').set('Origin', 'http://127.0.0.1:5173').set('Access-Control-Request-Method', 'POST');
  expect(allowed.status).toBe(204); expect(allowed.headers['access-control-allow-origin']).toBe('http://127.0.0.1:5173');
  expect((await request(app).post('/api/v2/media/sign').set('Origin', 'https://foreign.test')).status).toBe(403);
});
test('malformed and oversized JSON return sanitized 400/413; headers hide framework', async () => {
  const app = createApp();
  expect((await request(app).post('/api/v2/posts').set('Content-Type', 'application/json').send('{bad')).status).toBe(400);
  const response = await request(app).post('/api/v2/posts').send({ text: 'x'.repeat(17000) });
  expect(response.status).toBe(413); expect(response.text).not.toContain('stack');
  const health = await request(app).get('/api/health');
  expect(health.headers['x-powered-by']).toBeUndefined();
  expect(health.headers['x-content-type-options']).toBe('nosniff');
  expect(health.headers['cache-control']).toBe('no-store');
});
test('verified UID mutation limiter stops the 21st request', async () => {
  const sign = vi.fn(() => ({ ...createSignature('fixture') }));
  // Invalid payloads still consume an authenticated mutation allowance, without calling signer.
  const app = createApp(async () => ({ uid: 'limited', name: 'Fixture' }), sign);
  for (let index = 0; index < 20; index++) expect((await request(app).post('/api/v2/media/sign').set('Authorization', 'Bearer fixture').send({})).status).toBe(400);
  expect((await request(app).post('/api/v2/media/sign').set('Authorization', 'Bearer fixture').send({})).status).toBe(429);
  expect(sign).not.toHaveBeenCalled();
});
