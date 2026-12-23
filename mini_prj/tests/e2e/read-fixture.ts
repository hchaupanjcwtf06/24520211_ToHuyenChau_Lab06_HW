import type {Page} from '@playwright/test';
// Explicit read fixture for isolated UI tests. Live service tests never call this.
export async function emptyReadFixture(page:Page){await page.route('**/api/v2/**',route=>{const request=route.request();if(request.method()!=='GET')return route.fallback();const path=new URL(request.url()).pathname;if(path==='/api/v2/posts'||path==='/api/v2/reels')return route.fulfill({json:[]});if(path==='/api/v2/streak')return route.fulfill({json:null});return route.fallback();});}
