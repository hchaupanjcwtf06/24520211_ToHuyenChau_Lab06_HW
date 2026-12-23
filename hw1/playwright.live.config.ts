import { defineConfig } from '@playwright/test';
import base from './playwright.config';
export default defineConfig({ ...base, testIgnore: [], testMatch: 'live*.spec.ts', timeout: 90000, expect: { timeout: 20000 } });
