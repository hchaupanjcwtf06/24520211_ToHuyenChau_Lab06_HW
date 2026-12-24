import {defineConfig} from 'vitest/config';
export default defineConfig({test:{include:['tests/**/*.test.ts'],globalSetup:['tests/global.ts'],setupFiles:['tests/environment.ts'],testTimeout:20000,hookTimeout:30000,fileParallelism:false}});
