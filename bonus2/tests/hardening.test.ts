import {randomUUID} from 'node:crypto';
import mongoose from 'mongoose';
import request from 'supertest';
import {afterAll,beforeAll,expect,it,inject} from 'vitest';
import {settings} from '../src/config.js';
import {relationalClient} from '../src/prisma.js';
import {ensureRoles} from '../src/rbac.js';
import {contentModels} from '../src/content.js';
import {createApp} from '../src/app.js';
import {WindowQuota} from '../src/hardening.js';
const env=settings(),owner=relationalClient(env.DATABASE_URL),runtime=relationalClient(inject('runtimeURL')),mongo=mongoose.createConnection(env.MONGODB_URI),models=contentModels(mongo),uid='bonus02-hardening-'+randomUUID();let ownerId='';
const app=createApp(runtime,async()=>({uid}),models);
beforeAll(async()=>{await mongo.asPromise();await models.Content.init();await ensureRoles(owner);ownerId=(await owner.user.create({data:{firebaseUid:uid,displayName:'Fictional quota author',roles:{create:{role:{connect:{name:'AUTHOR'}}}}}})).id;});afterAll(async()=>{await Promise.all([owner.$disconnect(),runtime.$disconnect(),mongo.close()]);});
it('fixed-window quota is per key, expires, and rejects new keys at bounded capacity without evicting live quotas',()=>{let now=0;const quota=new WindowQuota(2,1000,2,()=>now);expect(quota.take('a').allowed).toBe(true);expect(quota.take('a').allowed).toBe(true);expect(quota.take('a')).toEqual({allowed:false,retryAfter:1});expect(quota.take('b').allowed).toBe(true);expect(quota.take('c').allowed).toBe(false);now=1001;expect(quota.take('c').allowed).toBe(true);expect(quota.take('a').allowed).toBe(true);});
it('HTTP enforces Origin, bounded JSON, generic errors, private cache and actual per-IP429',async()=>{
 await request(app).get('/api/health').set('Origin','https://untrusted.invalid').expect(403);
 const valid=await request(app).get('/api/health').set('Origin','http://127.0.0.1:4178').expect(200);expect(valid.headers['access-control-allow-origin']).toBe('http://127.0.0.1:4178');expect(valid.headers['content-security-policy']).toContain("object-src 'none'");expect(valid.headers['x-content-type-options']).toBe('nosniff');expect(valid.headers['cache-control']).toBe('no-store');
 await request(app).post('/api/content').set('Content-Type','application/json').send('{malformed').expect(400);await request(app).post('/api/content').send({text:'x'.repeat(17000)}).expect(413);
 const isolated=createApp(runtime,async()=>({uid}),models);let last=await request(isolated).get('/api/health');for(let n=1;n<121;n++)last=await request(isolated).get('/api/health').set('X-Forwarded-For','192.0.2.'+n);expect(last.status).toBe(429);expect(Number(last.headers['retry-after'])).toBeGreaterThan(0);
});
it('keyset pages are bounded, stable at equal timestamps and never expose hidden content',async()=>{
 const time=new Date(Date.now()+60000);for(let n=0;n<3;n++)await models.Post.create({_id:randomUUID(),ownerId,clientRequestId:randomUUID(),createdAt:time,payload:{text:'Fictional pagination '+n}});await models.Post.create({_id:randomUUID(),ownerId,clientRequestId:randomUUID(),createdAt:new Date(time.getTime()+1),status:'hidden',payload:{text:'Hidden fixture must not be returned'}});
 const first=await request(app).get('/api/content?limit=2').set('Authorization','Bearer fixture').expect(200);const ids=new Set<string>((first.body as {id:string}[]).map(r=>r.id));const nextTime=first.headers['x-next-before-time'] as string,nextId=first.headers['x-next-before-id'] as string;
 expect(nextTime).toBe(time.toISOString());for(const row of first.body as {payload:{text:string}}[])expect(row.payload.text).toMatch(/^Fictional pagination /);const second=await request(app).get('/api/content').query({limit:2,beforeTime:nextTime,beforeId:nextId}).set('Authorization','Bearer fixture').expect(200);for(const row of second.body as {id:string}[])expect(ids.has(row.id)).toBe(false);expect((second.body as {payload:{text:string}}[])[0]!.payload.text).toMatch(/^Fictional pagination /);expect(JSON.stringify(first.body)+JSON.stringify(second.body)).not.toContain('Hidden fixture');await request(app).get('/api/content?beforeId='+randomUUID()).set('Authorization','Bearer fixture').expect(400);
});
it('verified actor write quota denies request31 before a malformed write can reach a store',async()=>{const isolated=createApp(runtime,async()=>({uid}),models);for(let n=0;n<30;n++)await request(isolated).post('/api/content').set('Authorization','Bearer fixture').send({invalid:true}).expect(400);await request(isolated).post('/api/content').set('Authorization','Bearer fixture').send({invalid:true}).expect(429);});
