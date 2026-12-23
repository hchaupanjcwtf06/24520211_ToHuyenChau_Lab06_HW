import {once} from 'node:events';
import Pusher from 'pusher';import {z} from 'zod';import {postDto} from '../../../packages/contracts/src/index.js';import type {Models} from './models.js';
export const channel='s3t-pulse-public-v1',event='post-delta';
const dbPost=postDto.extend({_id:z.preprocess(value=>String(value),postDto.shape._id),createdAt:z.preprocess(value=>value instanceof Date?value.toISOString():value,z.iso.datetime()),updatedAt:z.preprocess(value=>value instanceof Date?value.toISOString():value,z.iso.datetime())});
export async function startRealtime(db:Models){const client=new Pusher({appId:process.env.PUSHER_APP_ID!,key:process.env.PUSHER_KEY!,secret:process.env.PUSHER_SECRET!,cluster:process.env.PUSHER_CLUSTER!,useTLS:true});const stream=db.Post.db.db!.collection(db.Post.collection.name).watch([],{fullDocument:'updateLookup',maxAwaitTimeMS:500});const ready=once(stream,'resumeTokenChanged',{signal:AbortSignal.timeout(8000)});let tail=Promise.resolve(),queued=0,healthy=true;
 stream.on('change',change=>{if(queued>=100){healthy=false;console.error('Realtime queue capacity reached; clients must refresh.');return;}let payload:unknown;if(change.operationType==='delete')payload={type:'remove',id:String(change.documentKey._id)};else if('fullDocument'in change&&change.fullDocument){const parsed=dbPost.safeParse(change.fullDocument);if(!parsed.success){healthy=false;console.error('Invalid change document rejected.');return;}payload={type:'upsert',post:parsed.data};}else return;queued++;tail=tail.then(()=>client.trigger(channel,event,payload)).then(()=>{healthy=true;}).catch(()=>{healthy=false;console.error('Realtime delivery unavailable; no credential details logged.');}).then(()=>{queued--;});});
 stream.on('error',()=>{healthy=false;console.error('Mongo change stream unavailable; clients must refresh.');});
 await ready;
 return {healthy:()=>healthy,close:async()=>{stream.removeAllListeners();await stream.close();await tail;}};
}
