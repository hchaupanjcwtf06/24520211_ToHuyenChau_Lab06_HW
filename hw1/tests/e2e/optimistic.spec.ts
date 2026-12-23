import { expect, test } from '@playwright/test';
import { createPostSchema } from '../../shared/contracts';
test('controlled service fixture: pending, rollback, retry and duplicate click', async ({ page }) => {
  await page.route('**/src/auth.ts*', route => route.fulfill({ contentType: 'text/javascript', body: `export const useSession=()=>({user:{uid:'fixture',displayName:'Fixture member'},ready:true}); export const token=async()=>'fixture'; export const login=async()=>{}; export const logout=async()=>{};` }));
  const folder = `hw1/${'a'.repeat(64)}`;
  const publicId = '00000000-0000-4000-8000-000000000001';
  const mediaUrl = `https://res.cloudinary.com/fixture/image/upload/v1/${folder}/${publicId}.jpg`;
  await page.route('**/api/v2/media/sign', route => route.fulfill({ json: { cloudName: 'fixture', uploadUrl: 'https://api.cloudinary.com/v1_1/fixture/image/upload', apiKey: 'public', signature: 'a'.repeat(64), ttlSeconds: 3600, expiresAt: 9999999999, params: { timestamp: 100, folder, public_id: publicId, overwrite: 'false', allowed_formats: 'jpg,png,webp' } } }));
  await page.route('https://api.cloudinary.com/**', route => route.fulfill({ headers: { 'Access-Control-Allow-Origin': '*' }, json: { secure_url: mediaUrl, bytes: 1, format: 'jpg', resource_type: 'image', public_id: `${folder}/${publicId}` } }));
  let release: (() => void) | undefined;
  const gate = new Promise<void>(resolve => { release = resolve; });
  const mutationIds: string[] = []; let reads = 0;
  await page.route('**/api/v2/posts', async route => {
    if (route.request().method() === 'GET') { reads++; await route.fulfill({ json: [] }); return; }
    const input = createPostSchema.parse(route.request().postDataJSON()); mutationIds.push(input.clientMutationId);
    if (mutationIds.length === 1) { await gate; await route.fulfill({ status: 503, json: { error: 'Controlled failure' } }); }
    else await route.fulfill({ status: 201, json: { ...input, _id: '000000000000000000000001', authorUid: 'fixture', authorName: 'Fixture member', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() } });
  });
  await page.route('https://res.cloudinary.com/fixture/**', route => route.fulfill({ contentType: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aZ1cAAAAASUVORK5CYII=', 'base64') }));
  await page.goto('/');
  await expect(page.getByText('A fresh page, a shared beginning.')).toBeVisible();
  const initialReads = reads; // React StrictMode may start and abort an initial effect request.
  await page.getByLabel('Your moment', { exact: true }).fill('Controlled optimistic moment');
  await page.locator('#photo').setInputFiles({ name: 'photo.jpg', mimeType: 'image/jpeg', buffer: Buffer.from('x') });
  await page.getByRole('button', { name: 'Share moment' }).evaluate((button: HTMLButtonElement) => { button.click(); button.click(); });
  await expect(page.getByRole('article')).toHaveCount(1);
  await expect(page.getByRole('status').filter({ hasText: 'Sharing your moment…' })).toBeVisible();
  expect(mutationIds).toHaveLength(1);
  release?.();
  await expect(page.getByRole('alert')).toContainText('Could not share');
  await expect(page.getByRole('article')).toHaveCount(0);
  await expect(page.getByLabel('Your moment', { exact: true })).toHaveValue('Controlled optimistic moment');
  await page.getByRole('button', { name: 'Share moment' }).click();
  await expect(page.getByRole('status').filter({ hasText: 'Your moment is shared.' })).toBeVisible();
  await expect(page.getByRole('article')).toHaveCount(1);
  expect(mutationIds).toHaveLength(2); expect(mutationIds[0]).toBe(mutationIds[1]); expect(reads).toBe(initialReads);
});
