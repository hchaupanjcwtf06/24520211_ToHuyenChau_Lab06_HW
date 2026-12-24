import express from 'express';
import {settings} from './config.js';
const env=settings(),app=express();app.disable('x-powered-by');
app.get('/health',(_req,res)=>res.json({ok:true,assignment:'bonus03',transport:'not-yet-configured'}));
const server=app.listen(env.PORT,'127.0.0.1',()=>console.log('Bonus03 foundation listening on loopback:'+env.PORT));
const close=()=>{server.closeAllConnections();server.close();};process.once('SIGINT',close);process.once('SIGTERM',close);
