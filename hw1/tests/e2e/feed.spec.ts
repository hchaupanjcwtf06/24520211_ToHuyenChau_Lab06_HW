import { expect, test } from '@playwright/test';
test('feed, stories, keyboard dialog and mobile layout', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (['error', 'warning'].includes(message.type())) errors.push(message.text()); });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Life, a little closer.' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Open story:/ })).toHaveCount(3);
  await expect(page.getByRole('article')).toHaveCount(1);
  const story = page.getByRole('button', { name: 'Open story: A slower kind of morning' });
  await story.focus(); await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
  await expect(story).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});
