import type {Express,Response} from 'express';import {randomUUID} from 'node:crypto';import {reactionInput} from '../src/domain/models.js';import type {Store} from './store.js';
export function realtime(app:Express,store:Store){
 const clients=new Set<Response>();const recent=new Map<string,number>();
 app.get('/api/events',async(req,res)=>{
  if(clients.size>=100){res.status(503).end();return;}
  res.set({'Content-Type':'text/event-stream','Cache-Control':'no-cache, no-transform',Connection:'keep-alive','X-Accel-Buffering':'no'});res.flushHeaders();clients.add(res);
  const send=async()=>{try{const data=await store.read();if(!res.writableEnded)res.write(`id: ${data.revision}\ndata: ${JSON.stringify(data)}\n\n`);}catch{res.write('event: unavailable\ndata: {}\n\n');}};
  await send();const heartbeat=setInterval(()=>{if(!res.write(': heartbeat\n\n'))res.end();},15000);
  req.on('close',()=>{clearInterval(heartbeat);clients.delete(res);});
 });
 app.post('/api/reactions',async(req,res)=>{
  const input=reactionInput.safeParse(req.body);if(!input.success){res.status(400).json({error:'Choose a match and enter 1–240 characters.'});return;}
  if(req.headers.origin&&req.headers.origin!==`${req.protocol}://${req.get('host')}`){res.status(403).json({error:'Origin denied'});return;}
  const ip=req.ip??'unknown',now=Date.now();if(now-(recent.get(ip)??0)<800){res.status(429).json({error:'Please wait before posting again.'});return;}
  for(const [key,time] of recent)if(now-time>60000)recent.delete(key);if(recent.size>1000){res.status(503).json({error:'Please retry later.'});return;}recent.set(ip,now);
  try{const snapshot=await store.update(current=>{if(!current.matches.some(m=>m.id===input.data.matchId))throw new Error('Unknown match');return {...current,revision:current.revision+1,reactions:[{...input.data,id:randomUUID(),date:new Date().toISOString()},...current.reactions].slice(0,100)};});
   for(const client of clients)if(!client.write(`id: ${snapshot.revision}\ndata: ${JSON.stringify(snapshot)}\n\n`))client.end();res.status(201).json(snapshot);
  }catch{res.status(400).json({error:'Reaction could not be saved.'});}
 });
 return ()=>{for(const client of clients)client.end();clients.clear();};
}
