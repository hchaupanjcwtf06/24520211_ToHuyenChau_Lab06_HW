import request from 'supertest';
import { afterEach, expect, test, vi } from 'vitest';
import { v2 as cloudinary } from 'cloudinary';
import { createApp } from '../server/app';
import { createSignature, authorFolder } from '../server/media';
import { MAX_BYTES, signResponseSchema } from '../shared/contracts';
afterEach(() => vi.unstubAllEnvs());
function setup() {
  vi.stubEnv('CLOUDINARY_CLOUD_NAME', 'fixture-cloud');
  vi.stubEnv('CLOUDINARY_API_KEY', 'fixture-public-key');
  vi.stubEnv('CLOUDINARY_API_SECRET', 'fixture-server-secret');
  return createApp(async () => ({ uid: 'trusted-user', name: 'Demo' }));
}
test('signed contract uses verified UID and server-only allowlist', async () => {
  const response = await request(setup()).post('/api/v2/media/sign').set('Authorization', 'Bearer fixture').send({ mimeType: 'image/png', size: 100 });
  expect(response.status).toBe(200);
  expect(response.headers['cache-control']).toBe('no-store');
  const signed = signResponseSchema.parse(response.body);
  expect(signed.params.folder).toBe(authorFolder('trusted-user'));
  expect(signed.expiresAt - signed.params.timestamp).toBe(3600);
  expect(signed.signature).toBe(cloudinary.utils.api_sign_request(signed.params, 'fixture-server-secret'));
  expect(response.text).not.toContain('fixture-server-secret');
});
test.each([
  { mimeType: 'image/png', size: 0 }, { mimeType: 'image/png', size: 1.5 },
  { mimeType: 'image/png', size: MAX_BYTES + 1 }, { mimeType: 'image/gif', size: 100 },
  { mimeType: 'image/png', size: 100, folder: 'arbitrary' }
])('rejects invalid signing request %j', async body => {
  expect((await request(setup()).post('/api/v2/media/sign').set('Authorization', 'Bearer fixture').send(body)).status).toBe(400);
});
test('unsigned request returns 401 and does not sign', async () => {
  const sign = vi.fn(createSignature);
  expect((await request(createApp(undefined, sign)).post('/api/v2/media/sign').send({ mimeType: 'image/png', size: 10 })).status).toBe(401);
  expect(sign).not.toHaveBeenCalled();
});
