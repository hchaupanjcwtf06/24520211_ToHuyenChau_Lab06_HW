import express from 'express';
import {settings} from './config.js';
import {connectStores} from './database.js';
const env=settings(),stores=await connectStores(env),app=express();
app.disable('x-powered-by');
app.get('/api/health',(_req,res)=>res.json({ok:true,stores:['postgresql','mongodb']}));
const server=app.listen(env.PORT,'127.0.0.1',()=>console.log('Bonus02 listening on loopback:'+env.PORT));
async function close(){server.closeAllConnections();await new Promise<void>(resolve=>server.close(()=>resolve()));await stores.close();}
process.once('SIGINT',()=>void close());process.once('SIGTERM',()=>void close());
