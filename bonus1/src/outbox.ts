import {z} from 'zod';import {newPost,type PostInput} from './contract.js';
export const queuedPost=newPost.extend({attempts:z.number().int().min(0).max(5),nextAt:z.number().int().nonnegative(),queuedAt:z.number().int().nonnegative()});export type QueuedPost=z.infer<typeof queuedPost>;
export const queued=(input:PostInput):QueuedPost=>({...input,attempts:0,nextAt:0,queuedAt:Date.now()});
export function outbox(databaseName='bonus01-outbox'){let connection:Promise<IDBDatabase>|null=null;
 const open=()=>connection??=new Promise<IDBDatabase>((resolve,reject)=>{const request=indexedDB.open(databaseName,1);request.onupgradeneeded=()=>{request.result.createObjectStore('pending',{keyPath:'clientRequestId'});};request.onerror=()=>{connection=null;reject(Error('Local queue unavailable'));};request.onblocked=()=>{connection=null;reject(Error('Close older notebook tabs to update local storage'));};request.onsuccess=()=>{const db=request.result;db.onversionchange=()=>{db.close();connection=null;};resolve(db);};});
 const write=async(action:(store:IDBObjectStore)=>void)=>{const db=await open();await new Promise<void>((resolve,reject)=>{const transaction=db.transaction('pending','readwrite');transaction.oncomplete=()=>resolve();transaction.onerror=transaction.onabort=()=>reject(Error('Could not save local queue'));try{action(transaction.objectStore('pending'));}catch(error){transaction.abort();reject(error);}});};
 return {
  async put(value:unknown){const parsed=queuedPost.parse(value);await write(store=>{store.put(parsed);});},
  async remove(id:string){z.uuid().parse(id);await write(store=>{store.delete(id);});},
  async list(){const db=await open();return new Promise<{records:QueuedPost[];discarded:number}>((resolve,reject)=>{const transaction=db.transaction('pending','readwrite'),store=transaction.objectStore('pending'),request=store.openCursor();const records:QueuedPost[]=[];let discarded=0;request.onsuccess=()=>{const cursor=request.result;if(!cursor)return;const parsed=queuedPost.safeParse(cursor.value as unknown);if(parsed.success)records.push(parsed.data);else{cursor.delete();discarded++;}cursor.continue();};transaction.oncomplete=()=>resolve({records:records.sort((a,b)=>a.queuedAt-b.queuedAt||a.clientRequestId.localeCompare(b.clientRequestId)),discarded});transaction.onerror=transaction.onabort=()=>reject(Error('Could not read local queue'));});},
  async close(){const db=await connection;db?.close();connection=null;}
 };
}
export const pendingPosts=outbox();
