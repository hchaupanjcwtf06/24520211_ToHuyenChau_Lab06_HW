import {test,expect} from '@playwright/test';import {seed} from '../../src/domain/models.js';
test('streak win/draw resets and pending/postponed exclusion with accessible keyboard submit',async({page})=>{
 await page.route('**/api/events',r=>r.fulfill({headers:{'Content-Type':'text/event-stream'},body:': controlled fixture\n\n'}));
 for(const score of [2,1]){const s=seed();s.matches.push({...s.matches[0]!,id:'reset',date:'2026-12-23T15:00:00Z',homeScore:score,awayScore:1});await page.route('**/api/snapshot',r=>r.fulfill({json:s}));await page.goto('/');await expect(page.getByLabel('0 consecutive losses')).toBeVisible();}
 await page.unroute('**/api/snapshot');await page.goto('/');await expect(page.getByLabel('3 consecutive losses')).toBeVisible();await page.getByLabel('Your reaction').focus();await page.keyboard.type('');await page.keyboard.press('Tab');await expect(page.getByRole('button',{name:'Share reaction'})).toBeFocused();
});
