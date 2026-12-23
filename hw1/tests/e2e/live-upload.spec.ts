import 'dotenv/config';
import { test, expect } from '@playwright/test';
import { once } from 'node:events';
import type { Server } from 'node:http';
import { v2 as cloudinary } from 'cloudinary';
import { createApp } from '../../server/app';
import { cloudConfig } from '../../server/media';
import { liveAccount } from '../helpers/live';
import { connectDatabase, disconnectDatabase, PostModel } from '../../server/model';
let api: Server;
let account: Awaited<ReturnType<typeof liveAccount>>;
let publicId: string | undefined;
test.beforeAll(async () => {
  account = await liveAccount();
  await connectDatabase(process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/hw01'); await PostModel.init();
  api = createApp().listen(3007, '127.0.0.1'); await once(api, 'listening');
});
test.afterAll(async () => {
  if (publicId) { const env = cloudConfig(); cloudinary.config({ cloud_name: env.CLOUDINARY_CLOUD_NAME, api_key: env.CLOUDINARY_API_KEY, api_secret: env.CLOUDINARY_API_SECRET }); await cloudinary.uploader.destroy(publicId); }
  if (account) { await PostModel.deleteMany({ authorUid: account.uid }); await account.cleanup(); }
  await disconnectDatabase();
  if (api) await new Promise<void>(resolve => api.close(() => resolve()));
});
test('real Firebase login and direct browser upload to Cloudinary', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Email', { exact: true }).fill(account.email);
  await page.getByLabel('Password', { exact: true }).fill(account.password);
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Sign out' })).toBeVisible();
  const image = await fetch('https://res.cloudinary.com/demo/image/upload/sample.jpg');
  if (!image.ok) throw new Error('Public demo image unavailable');
  await page.getByLabel('Your moment', { exact: true }).fill('A fictional community garden moment.');
  await page.locator('#photo').setInputFiles({ name: 'garden.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(await image.arrayBuffer()) });
  const uploaded = page.waitForResponse(response => /^https:\/\/api\.cloudinary\.com\/v1_1\/[^/]+\/image\/upload$/.test(response.url()));
  await page.getByRole('button', { name: 'Share moment' }).click();
  const response = await uploaded;
  expect(response.status()).toBe(200);
  const result: unknown = await response.json();
  if (result && typeof result === 'object' && 'public_id' in result && typeof result.public_id === 'string') publicId = result.public_id;
  await expect(page.getByRole('status').filter({ hasText: 'Your moment is shared.' })).toBeVisible();
  await expect(page.getByRole('article').filter({ hasText: 'A fictional community garden moment.' })).toHaveCount(1);
  await page.reload();
  await expect(page.getByRole('article').filter({ hasText: 'A fictional community garden moment.' })).toHaveCount(1);
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page.getByRole('button', { name: 'Sign in', exact: true })).toBeVisible();
});
