import express from 'express';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
export const app=express();app.disable('x-powered-by');app.set('trust proxy',1);app.get('/api/health',(_req,res)=>res.json({ok:true,application:'s3t-pulse'}));app.use(express.static(resolve('dist/web')));
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)app.listen(Number(process.env.PORT??4190),'0.0.0.0');
