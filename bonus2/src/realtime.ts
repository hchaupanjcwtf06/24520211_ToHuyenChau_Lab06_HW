import Pusher from 'pusher';
import {z} from 'zod';
import type {ContentModels} from './content.js';
import {feedHintSchema,feedChannel} from './feed-contract.js';
export {feedHintSchema,feedChannel} from './feed-contract.js';
export function channelName(){return z.string().regex(/^private-bonus02-[a-z0-9-]{1,100}$/).parse(process.env.PUSHER_CHANNEL??feedChannel);}
export function pusherSettings(){return z.object({PUSHER_APP_ID:z.string().min(1),PUSHER_KEY:z.string().min(1),PUSHER_SECRET:z.string().min(1),PUSHER_CLUSTER:z.string().regex(/^[a-z0-9]+$/)}).parse(process.env);}
export function publisher(){const e=pusherSettings();return new Pusher({appId:e.PUSHER_APP_ID,key:e.PUSHER_KEY,secret:e.PUSHER_SECRET,cluster:e.PUSHER_CLUSTER,useTLS:true,timeout:5000});}
export async function startChangeBridge(models:ContentModels,pusher:Pusher,channel=channelName()){
 if(!/^private-bonus02-[a-zA-Z0-9-]{1,100}$/.test(channel))throw Error('Dedicated private Bonus02 channel required');
 const database=models.Content.db.db;if(!database)throw Error('Connected Mongo database required');
 const stream=database.collection(models.Content.collection.name).watch([{$match:{operationType:{$in:['insert','update','replace']}}}],{fullDocument:'updateLookup',maxAwaitTimeMS:1000});
 let stopped=false,failed=false;let delivered=0;
 async function send(change:unknown){const parsed=z.object({fullDocument:z.object({_id:z.uuid(),clientRequestId:z.uuid(),kind:z.enum(['Post','Reel','Streak']),status:z.enum(['visible','hidden']),moderationRevision:z.number().int().nonnegative(),createdAt:z.coerce.date()}).nullable().optional()}).parse(change);const doc=parsed.fullDocument;if(!doc)return;const hint=feedHintSchema.parse({id:doc._id,clientRequestId:doc.clientRequestId,kind:doc.kind,status:doc.status,revision:doc.moderationRevision,createdAt:doc.createdAt.toISOString()});await pusher.trigger(channel,'content_changed',hint);delivered++;}
 const first=await stream.tryNext();if(first)await send(first);
 const running=(async()=>{try{while(!stopped){const change=await stream.tryNext();if(change)await send(change);}}catch{if(!stopped){failed=true;console.error('Change bridge interrupted; clients must refresh authoritative API snapshot.');}}})();
 return {state:()=>({delivered,failed}),async close(){stopped=true;await stream.close();await running;}};
}
