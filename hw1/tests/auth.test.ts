import request from 'supertest';
import { expect, test, vi } from 'vitest';
import { createApp } from '../server/app';

test('missing/malformed tokens return 401 before mutations or service calls', async () => {
  const verify = vi.fn();
  const app = createApp(verify);
  for (const authorization of ['', 'Basic x', 'Bearer x y']) {
    expect((await request(app).post('/api/v2/posts').set('Authorization', authorization).send({ authorUid: 'forged' })).status).toBe(401);
  }
  expect(verify).not.toHaveBeenCalled();
});
test('rejected verifier returns 401 without exposing reason', async () => {
  const app = createApp(async () => { throw new Error('private credential detail'); });
  const response = await request(app).get('/api/v2/session').set('Authorization', 'Bearer invalid');
  expect(response.status).toBe(401);
  expect(response.text).not.toContain('credential detail');
});
test('identity comes from verified token', async () => {
  const app = createApp(async () => ({ uid: 'trusted', name: 'Demo' }));
  const response = await request(app).get('/api/v2/session?uid=forged').set('Authorization', 'Bearer valid');
  expect(response.body).toEqual({ uid: 'trusted', name: 'Demo' });
});
