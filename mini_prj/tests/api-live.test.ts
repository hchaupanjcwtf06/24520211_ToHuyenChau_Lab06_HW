import {afterAll,beforeAll,expect,test} from 'vitest';
import {config} from 'dotenv';
import {randomUUID} from 'node:crypto';
import type {Server} from 'node:http';
import {database} from '../apps/api/src/models.js';
import {createApi} from '../apps/api/src/app.js';
import {firebaseAuth} from '../apps/api/src/auth.js';
config({quiet:true});
let db:Awaited<ReturnType<typeof database>>;
let server:Server;let base='';let token='';let otherToken='';
const prefix='pulse_test_'+randomUUID().replaceAll('-','').slice(0,16);
const uids=['pulse-test-'+randomUUID(),'pulse-test-'+randomUUID()];
const created:string[]=[];
beforeAll(async()=>{
 const uri=new URL(process.env.MONGODB_URI!);uri.pathname='/'+prefix;
 db=await database(uri.toString());
 server=createApi(db).listen(0,'127.0.0.1');await new Promise<void>(r=>server.once('listening',r));
 const address=server.address();if(!address||typeof address==='string')throw Error('Port unavailable');base='http://127.0.0.1:'+address.port;
 const tokens:string[]=[];
 for(const uid of uids){const email=uid+'@example.com',password='Pulse!'+randomUUID();await firebaseAuth().createUser({uid,email,password});created.push(uid);const result=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key='+process.env.VITE_FIREBASE_API_KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password,returnSecureToken:true})});const data:unknown=await result.json();if(!result.ok||typeof data!=='object'||!data||!('idToken'in data)||typeof data.idToken!=='string')throw Error('Firebase test sign-in failed (credentials withheld)');tokens.push(data.idToken);}
 [token,otherToken]=tokens as [string,string];
},60000);
afterAll(async()=>{
 if(server){server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));}
 if(db){if(db.connection.name!==prefix||!prefix.startsWith('pulse_test_'))throw Error('Unsafe cleanup refused');for(const collection of Object.values(db.connection.collections))await collection.drop();await db.connection.close();}
 for(const uid of created)await firebaseAuth().deleteUser(uid);
},30000);
function call(path:string,method='GET',body?:unknown,identity=token){return fetch(base+path,{method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+identity},...(body===undefined?{}:{body:JSON.stringify(body)})});}
test('real Mongo indexes, verified Firebase ownership, validation and idempotent CRUD',async()=>{
 for(const model of [db.Post,db.Reel,db.Streak]){const indexes=await model.collection.indexes();expect(indexes.some(i=>i.unique&&i.key.ownerId===1&&i.key.clientRequestId===1)).toBe(true);expect(indexes.some(i=>i.key.createdAt===-1)).toBe(true);}
 const input={clientRequestId:randomUUID(),title:'Fictional harbor route',body:'A neutral fictional community demonstration.',track:'civic'};
 expect((await call('/api/v2/posts','POST',input,'invalid')).status).toBe(401);
 expect((await call('/api/v2/posts','POST',{...input,ownerId:'spoof'})).status).toBe(400);
 const replies=await Promise.all(Array.from({length:6},()=>call('/api/v2/posts','POST',input)));
 expect(replies.filter(r=>r.status===201)).toHaveLength(1);expect(replies.every(r=>r.status===200||r.status===201)).toBe(true);
 const row=await replies[0]!.json() as {_id:string;ownerId:string;createdAt:string;updatedAt:string};
 expect(row.ownerId).toBe(uids[0]);expect(new Date(row.createdAt).getTime()).toBeGreaterThan(0);expect(row.updatedAt).toBeTruthy();expect(await db.Post.countDocuments()).toBe(1);
 expect((await call('/api/v2/posts','POST',{...input,title:'Different content'})).status).toBe(409);
 expect((await call('/api/v2/posts/'+row._id,'PATCH',{title:'Stolen modification'},otherToken)).status).toBe(404);
 expect((await call('/api/v2/posts/'+row._id,'DELETE',undefined,otherToken)).status).toBe(404);
 expect((await call('/api/v2/posts/'+row._id,'PATCH',{title:'Updated fictional route'})).status).toBe(200);
 expect((await call('/api/v2/posts/not-an-id')).status).toBe(400);
 expect((await call('/api/v2/posts')).status).toBe(200);
 expect((await call('/api/v2/streak','PUT',{clientRequestId:randomUUID(),key:'man-dan-demo',matches:[]})).status).toBe(403);
 process.env.MANAGER_UIDS=uids[0];expect((await call('/api/v2/streak','PUT',{clientRequestId:randomUUID(),key:'man-dan-demo',matches:[]})).status).toBe(200);
 expect((await call('/api/v2/streak')).status).toBe(200);
 expect((await call('/api/v2/posts/'+row._id,'DELETE')).status).toBe(204);
 expect(await db.Post.countDocuments()).toBe(0);
},30000);

test('verified post-match reaction persists as football content',async()=>{const response=await call('/api/v2/posts','POST',{clientRequestId:randomUUID(),title:'After the fictional final whistle',body:'A neutral supporter reaction to a simulated match.',track:'football',kind:'reaction'});expect(response.status).toBe(201);const row=await response.json() as {_id:string;kind:string;track:string};expect(row.kind).toBe('reaction');expect(row.track).toBe('football');expect(await db.Post.countDocuments({_id:row._id,ownerId:uids[0],kind:'reaction'})).toBe(1);});

test('atomic petition guard counts concurrent retries once per verified account',async()=>{const created=await call('/api/v2/posts','POST',{clientRequestId:randomUUID(),title:'Fictional community review',body:'A neutral petition for this isolated test only.',track:'civic'});const {_id}=await created.json() as {_id:string};const requestId=randomUUID();const results=await Promise.all(Array.from({length:30},(_,index)=>call('/api/v2/posts/'+_id+'/petition','POST',{clientRequestId:index<15?requestId:randomUUID()},index<15?token:otherToken)));expect(results.filter(r=>r.status===201)).toHaveLength(2);expect(results.every(r=>r.status===200||r.status===201)).toBe(true);const post=await db.Post.findById(_id);expect(post?.petitionCount).toBe(2);expect(post?.petitionSigners).toHaveLength(2);const dto=await (await call('/api/v2/posts/'+_id)).json() as Record<string,unknown>;expect(dto).not.toHaveProperty('petitionSigners');expect(dto).not.toHaveProperty('petitionRequests');expect(dto.revision).toBe(2);});
