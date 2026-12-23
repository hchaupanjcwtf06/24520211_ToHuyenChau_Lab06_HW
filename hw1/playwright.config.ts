import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e',
  testIgnore: 'live*.spec.ts',
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:5173', channel: 'msedge', screenshot: 'off', trace: 'off', video: 'off' },
  webServer: { command: 'npm run dev', url: 'http://127.0.0.1:5173', reuseExistingServer: !process.env.CI },
  reporter: 'list'
});
