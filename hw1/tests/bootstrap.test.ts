import { once } from 'node:events';
import { afterEach, expect, test } from 'vitest';
import type { Server } from 'node:http';
import { createApp } from '../server/app';

let server: Server | undefined;
afterEach(async () => { if (server) await new Promise<void>((resolve, reject) => server?.close(error => error ? reject(error) : resolve())); });
test('API health responds over HTTP', async () => {
  server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('No listening port');
  const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ status: 'ok' });
});
