import {test,expect} from '@playwright/test';import {seed} from '../../src/domain/models.js';
test('responsive dashboard, table and keyboard names; explicit loading, empty and error',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{name:'Still here. Still our club.'})).toBeVisible();await expect(page.getByLabel('3 consecutive losses')).toBeVisible();await expect(page.getByRole('table')).toBeVisible();await expect(page.getByText('Second from bottom. Every point matters.')).toBeVisible();
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.keyboard.press('Tab');await expect(page.locator(':focus')).toHaveAttribute('href','#main');
 await page.route('**/api/snapshot',async route=>{await new Promise(r=>setTimeout(r,150));await route.fulfill({json:{...seed(),teams:[],matches:[],reactions:[]}});});await page.reload();await expect(page.getByRole('status')).toContainText('Loading');await expect(page.getByText('No league data yet.')).toBeVisible();await expect(page.getByText('No matches yet.')).toBeVisible();
 await page.route('**/api/snapshot',route=>route.fulfill({status:503,json:{error:'unavailable'}}));await page.reload();await expect(page.getByRole('alert')).toBeVisible();await expect(page.getByRole('button',{name:'Try again'})).toBeEnabled();
});
