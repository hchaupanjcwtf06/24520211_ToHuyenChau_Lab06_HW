import express from 'express';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
import {Store} from './store.js';
import {realtime} from './realtime.js';
export const store=new Store(resolve(process.env.DATA_FILE??'.local/data.json'));
export const app=express();app.set('trust proxy',1);app.disable('x-powered-by');app.get('/api/health',(_req,res)=>{res.json({ok:true,source:'simulated'});});
app.get('/api/snapshot',async(_req,res)=>{try{res.setHeader('Cache-Control','no-store');res.json(await store.read());}catch{res.status(503).json({error:'Match data unavailable. Please retry.'});}});
app.use(express.json({limit:'2kb'}));realtime(app,store);
app.use(express.static(resolve('dist')));
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)app.listen(Number(process.env.PORT??4183),'0.0.0.0');
