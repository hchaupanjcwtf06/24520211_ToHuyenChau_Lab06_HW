import type { Page } from '@playwright/test';
export async function controlledSession(page: Page) {
  // Only deterministic browser tests replace the external Firebase/Pusher modules.
  // Live service tests never call this helper.
  await page.route('**/src/auth.ts*', route => route.fulfill({ contentType: 'text/javascript', body: `export const useSession=()=>({user:{uid:'fixture',displayName:'Fixture member'},ready:true}); export const token=async()=>'fixture'; export const login=async()=>{}; export const logout=async()=>{};` }));
  await page.route('**/node_modules/.vite/deps/pusher-js.js*', route => route.fulfill({ contentType: 'text/javascript', body: `export default class Pusher { constructor(){this.connection={bind(){},unbind(){}}} subscribe(){return {bind(){},unbind(){}}} unsubscribe(){} disconnect(){} }` }));
}
