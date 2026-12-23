import express from 'express';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';import {config} from 'dotenv';
config({quiet:true});export const app=express();app.disable('x-powered-by');app.get('/api/health',(_req,res)=>res.json({ok:true,assignment:'bonus01'}));app.use(express.static(resolve('dist/web')));
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)app.listen(Number(process.env.PORT??4191),'127.0.0.1');
