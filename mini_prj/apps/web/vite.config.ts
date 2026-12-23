import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import {resolve} from 'node:path';
export default defineConfig({root:resolve('apps/web'),envDir:resolve('.'),plugins:[react()],build:{outDir:resolve('dist/web'),emptyOutDir:true},server:{port:4174,proxy:{'/api':'http://127.0.0.1:4190'}}});
