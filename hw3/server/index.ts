import express from 'express';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
export const app=express();app.disable('x-powered-by');app.get('/api/health',(_req,res)=>{res.json({ok:true,source:'simulated'});});app.use(express.static(resolve('dist')));
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)app.listen(Number(process.env.PORT??4183),'0.0.0.0');
