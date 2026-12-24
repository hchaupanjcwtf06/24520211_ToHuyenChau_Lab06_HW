import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'tests/e2e',workers:1,retries:0,timeout:90000,globalTimeout:180000,reporter:'list',use:{baseURL:process.env.BONUS02_BASE_URL,viewport:{width:1440,height:1100},headless:true,...(process.env.CI?{}:{channel:'msedge'}),screenshot:'off',trace:'off',video:'off'}});
