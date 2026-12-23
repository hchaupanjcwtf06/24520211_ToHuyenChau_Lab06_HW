import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { controlledSession } from '../helpers/browserFixtures';
import { previewPosts } from '../../src/sample';
test('WCAG A/AA checks on desktop and mobile feed', async ({ page }) => {
  await controlledSession(page);
  await page.route('**/api/v2/posts', route => route.fulfill({ json: previewPosts }));
  await page.goto('/'); await expect(page.getByRole('article')).toHaveCount(1);
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) }))).toEqual([]);
  }
});
