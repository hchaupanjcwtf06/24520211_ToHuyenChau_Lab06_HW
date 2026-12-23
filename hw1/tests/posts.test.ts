import request from 'supertest';
import { expect, test, vi } from 'vitest';
import { createApp } from '../server/app';
import type { PostRepository } from '../server/posts';
import { verifyMedia } from '../server/posts';
import { previewPosts } from '../src/sample';
const identity = { uid: 'trusted', name: 'Demo' };
const input = { text: 'A garden moment', mediaUrl: 'https://res.cloudinary.com/fixture/image/upload/a.jpg', clientMutationId: crypto.randomUUID() };
function setup() {
  const repository: PostRepository = { list: vi.fn().mockResolvedValue(previewPosts), insert: vi.fn().mockResolvedValue({ post: previewPosts[0], inserted: true }) };
  const media = vi.fn().mockResolvedValue(undefined);
  const publish = vi.fn().mockResolvedValue(undefined);
  return { app: createApp(async () => identity, undefined, repository, media, publish), repository, media, publish };
}
test('GET uses validated response and POST verifies media with trusted UID', async () => {
  const { app, repository, media } = setup();
  expect((await request(app).get('/api/v2/posts')).body).toEqual(previewPosts);
  const response = await request(app).post('/api/v2/posts').set('Authorization', 'Bearer fixture').send(input);
  expect(response.status).toBe(201);
  expect(media).toHaveBeenCalledWith(input.mediaUrl, identity.uid);
  expect(repository.insert).toHaveBeenCalledWith(input, identity);
});
test('invalid/spoofed payload is 400, missing token 401', async () => {
  const { app, repository } = setup();
  expect((await request(app).post('/api/v2/posts').send(input)).status).toBe(401);
  expect((await request(app).post('/api/v2/posts').set('Authorization', 'Bearer fixture').send({ ...input, authorUid: 'spoof' })).status).toBe(400);
  expect((await request(app).post('/api/v2/posts').set('Authorization', 'Bearer fixture').send({ ...input, text: '' })).status).toBe(400);
  expect(repository.insert).not.toHaveBeenCalled();
});
test('provider validator rejects foreign URLs before any provider call', async () => {
  vi.stubEnv('CLOUDINARY_CLOUD_NAME', 'fixture'); vi.stubEnv('CLOUDINARY_API_KEY', 'public'); vi.stubEnv('CLOUDINARY_API_SECRET', 'fixture-secret');
  try { await expect(verifyMedia('https://evil.test/image.png', 'trusted')).rejects.toMatchObject({ status: 400 }); }
  finally { vi.unstubAllEnvs(); }
});
test('Express 5 handles rejected repository promises without leaking internals', async () => {
  const { repository } = setup();
  repository.list = async () => { throw new Error('private database details'); };
  const response = await request(createApp(undefined, undefined, repository)).get('/api/v2/posts');
  expect(response.status).toBe(500);
  expect(response.text).not.toContain('private database');
});
test('idempotent response does not broadcast a second insert', async () => {
  const { app, repository, publish } = setup();
  repository.insert = vi.fn().mockResolvedValue({ post: previewPosts[0], inserted: false });
  const response = await request(app).post('/api/v2/posts').set('Authorization', 'Bearer fixture').send(input);
  expect(response.status).toBe(200);
  expect(publish).not.toHaveBeenCalled();
});
