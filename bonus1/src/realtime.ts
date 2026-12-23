import Pusher from 'pusher';import {z} from 'zod';import type {Store} from './model.js';import {toRecord} from './model.js';
export const threadChannel='bonus01-common-thread',threadEvent='post-created';
export function publisher(){return new Pusher({appId:process.env.PUSHER_APP_ID!,key:process.env.PUSHER_KEY!,secret:process.env.PUSHER_SECRET!,cluster:process.env.PUSHER_CLUSTER!,useTLS:true});}
const document=z.object({_id:z.unknown(),clientRequestId:z.uuid(),text:z.string().min(1).max(500),createdAt:z.date(),updatedAt:z.date()});
export async function relay(store:Store){const stream=store.connection.db!.collection(store.Post.collection.name).watch([{$match:{operationType:'insert'}}],{fullDocument:'updateLookup',maxAwaitTimeMS:500,batchSize:25});await stream.tryNext();const client=publisher();let closing=false,healthy=true;
 const pump=(async()=>{try{for await(const change of stream){if(!('fullDocument'in change)||!change.fullDocument)continue;const parsed=document.safeParse(change.fullDocument);if(!parsed.success){healthy=false;continue;}try{await client.trigger(threadChannel,threadEvent,toRecord(parsed.data));healthy=true;}catch{healthy=false;console.error('Bonus realtime delivery unavailable; no credential details logged.');}}}catch{if(!closing){healthy=false;console.error('Bonus Mongo change stream unavailable.');}}})();
 return {healthy:()=>healthy,close:async()=>{closing=true;await stream.close();await pump;}};
}
