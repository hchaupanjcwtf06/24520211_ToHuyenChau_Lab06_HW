import {test,expect} from '@playwright/test';
import {config} from 'dotenv';import {randomUUID} from 'node:crypto';import type {Server} from 'node:http';
import {database} from '../../apps/api/src/models.js';import {createApi} from '../../apps/api/src/app.js';import {firebaseAuth} from '../../apps/api/src/auth.js';import {provider} from '../../apps/api/src/media.js';
config({quiet:true});
const uid='pulse-media-'+randomUUID(),email=uid+'@example.com',password='Pulse!'+randomUUID(),name='pulse_media_test_'+randomUUID().replaceAll('-','');
let db:Awaited<ReturnType<typeof database>>,server:Server,created=false;
test.beforeAll(async()=>{const uri=new URL(process.env.MONGODB_URI!);uri.pathname='/'+name;db=await database(uri.toString());server=createApi(db).listen(4190,'127.0.0.1');await new Promise<void>(r=>server.once('listening',r));await firebaseAuth().createUser({uid,email,password});created=true;});
test.afterAll(async()=>{if(server){server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));}if(db){for(const asset of await db.Media.find({ownerId:uid}).lean()){if(asset.publicId==='s3t-pulse/'+asset.grantId)await provider().uploader.destroy(asset.publicId,{resource_type:asset.resourceType as 'image'|'video'});}if(db.connection.name!==name||!name.startsWith('pulse_media_test_'))throw Error('Unsafe cleanup refused');await db.connection.dropDatabase();await db.connection.close();}if(created)await firebaseAuth().deleteUser(uid);});
test('real direct browser upload, provider verification and URL persistence; denied invalid requests',async({page,request})=>{
 test.setTimeout(90000);
 expect((await request.post('http://127.0.0.1:4190/api/v2/media/sign',{data:{mime:'image/png',bytes:100}})).status()).toBe(401);
 await page.goto('/dossier/harbor-path');await page.getByLabel('Email',{exact:true}).fill(email);await page.getByLabel('Password',{exact:true}).fill(password);
 const signIn=page.waitForResponse(r=>r.url().includes('accounts:signInWithPassword'));await page.getByRole('button',{name:'Sign in',exact:true}).click();const login=await signIn;const data=await login.json() as {idToken:string};const headers={Authorization:'Bearer '+data.idToken};await expect(page.getByRole('button',{name:'Sign out'})).toBeVisible();
 expect((await request.post('http://127.0.0.1:4190/api/v2/media/sign',{headers,data:{mime:'text/html',bytes:10}})).status()).toBe(400);
 expect((await request.post('http://127.0.0.1:4190/api/v2/media/sign',{headers,data:{mime:'image/png',bytes:16*1024*1024}})).status()).toBe(400);
 expect((await request.post('http://127.0.0.1:4190/api/v2/media/sign',{headers,data:{mime:'image/png',bytes:100,public_id:'old-asset'}})).status()).toBe(400);
 const base64=await page.evaluate(()=>{const canvas=document.createElement('canvas');canvas.width=16;canvas.height=16;const ctx=canvas.getContext('2d')!;ctx.fillStyle='#183c37';ctx.fillRect(0,0,16,16);return canvas.toDataURL('image/png').split(',')[1]!;});
 await page.getByLabel('Media file').setInputFiles({name:'original-demo.png',mimeType:'image/png',buffer:Buffer.from(base64,'base64')});
 let providerRequests=0;page.on('request',r=>{if(r.url().startsWith('https://api.cloudinary.com/')&&r.method()==='POST')providerRequests++;});
 await page.getByRole('button',{name:'Upload media',exact:true}).click();await expect(page.getByRole('status')).toHaveText('Provider verified. Media saved.',{timeout:60000});expect(providerRequests).toBe(1);
 const asset=await db.Media.findOne({ownerId:uid,verified:true}).lean();expect(asset?.url).toMatch(/^https:\/\/res\.cloudinary\.com\//);expect(asset?.bytes).toBe(Buffer.from(base64,'base64').length);
 expect((await request.post('http://127.0.0.1:4190/api/v2/media/complete',{headers,data:{grantId:randomUUID()}})).status()).toBe(404);
 await page.getByLabel('Media file').setInputFiles({name:'bad.txt',mimeType:'text/plain',buffer:Buffer.from('invalid')});await page.getByRole('button',{name:'Upload media',exact:true}).click();await expect(page.getByRole('status')).toContainText('Choose PNG');expect(providerRequests).toBe(1);
 // Controlled stalled-network fixture verifies user cancellation; the preceding upload was live.
 let release:(()=>void)|undefined;await page.route('https://api.cloudinary.com/**',async route=>{await new Promise<void>(resolve=>{release=resolve;});await route.abort().catch(()=>undefined);});
 await page.getByLabel('Media file').setInputFiles({name:'cancel-demo.png',mimeType:'image/png',buffer:Buffer.from(base64,'base64')});await page.getByRole('button',{name:'Upload media',exact:true}).click();await expect.poll(()=>Boolean(release)).toBe(true);await page.getByRole('button',{name:'Cancel upload'}).click();release?.();await expect(page.getByRole('status')).toHaveText('Upload cancelled');expect(await db.Media.countDocuments({ownerId:uid,verified:true})).toBe(1);
});
