import {randomUUID} from 'node:crypto';
import mongoose from 'mongoose';
import {createRequire} from 'node:module';
import {expect,it} from 'vitest';
import {settings} from '../src/config.js';
import {contentModels} from '../src/content.js';
import {publisher,pusherSettings,startChangeBridge,feedHintSchema} from '../src/realtime.js';
import {EventGate} from '../src/event-gate.js';
// Published CommonJS runtime is the constructor, while its declarations export a default.
const Client:typeof import('pusher-js').default=createRequire(import.meta.url)('pusher-js');
it('real fullDocument change reaches a private Pusher subscriber without body or identity leakage',async()=>{
 const e=pusherSettings(),pusher=publisher(),channel='private-bonus02-test-'+randomUUID(),mongo=await mongoose.createConnection(settings().MONGODB_URI).asPromise(),models=contentModels(mongo);await models.Content.init();
 const client=new Client(e.PUSHER_KEY,{cluster:e.PUSHER_CLUSTER,forceTLS:true,channelAuthorization:{customHandler:(params,callback)=>{try{callback(null,pusher.authorizeChannel(params.socketId,params.channelName));}catch{callback(new Error('Own test subscriber authorization failed'),null);}}}});
 let bridge:Awaited<ReturnType<typeof startChangeBridge>>|undefined;
 try{const subscription=client.subscribe(channel);await new Promise<void>((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Actual Pusher subscription timeout')),15000);subscription.bind('pusher:subscription_succeeded',()=>{clearTimeout(timer);resolve();});});
  bridge=await startChangeBridge(models,pusher,channel);const id=randomUUID(),requestId=randomUUID();const received=new Promise<unknown>((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Actual change-event timeout')),15000);subscription.bind('content_changed',(event:unknown)=>{if(feedHintSchema.safeParse(event).success&&(event as {id:string}).id===id){clearTimeout(timer);resolve(event);}});});
  await models.Post.create({_id:id,clientRequestId:requestId,ownerId:randomUUID(),payload:{text:'Private fixture body must never broadcast'}});const event=await received;expect(feedHintSchema.parse(event)).toMatchObject({id,clientRequestId:requestId,revision:0});expect(JSON.stringify(event)).not.toContain('Private fixture');expect(event).not.toHaveProperty('ownerId');expect(event).not.toHaveProperty('payload');
  const changed=new Promise<unknown>((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Actual updateLookup event timeout')),15000);subscription.bind('content_changed',(data:unknown)=>{const parsed=feedHintSchema.safeParse(data);if(parsed.success&&parsed.data.id===id&&parsed.data.revision===1){clearTimeout(timer);resolve(data);}});});await models.Content.updateOne({_id:id},{$set:{status:'hidden',moderationRevision:1}});expect(await changed).toMatchObject({id,status:'hidden',revision:1});expect(bridge.state().failed).toBe(false);
 }finally{client.disconnect();await bridge?.close();await mongo.close();}
},40000);
it('bounded client gate rejects duplicate/stale/invalid events, including an old insert after moderation',()=>{const gate=new EventGate(),event={id:randomUUID(),clientRequestId:randomUUID(),kind:'Post',status:'visible',revision:0,createdAt:new Date().toISOString()};expect(gate.accept(event)).toBe(true);expect(gate.accept(event)).toBe(false);expect(gate.accept({...event,revision:1,status:'hidden'})).toBe(true);expect(gate.accept(event)).toBe(false);expect(gate.accept({...event,payload:'unexpected private body'})).toBe(false);});
