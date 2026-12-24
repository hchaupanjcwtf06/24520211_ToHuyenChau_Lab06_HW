import {randomUUID} from 'node:crypto';
import mongoose from 'mongoose';
import request from 'supertest';
import {afterAll,beforeAll,expect,it,inject} from 'vitest';
import {settings} from '../src/config.js';
import {relationalClient} from '../src/prisma.js';
import {ensureRoles} from '../src/rbac.js';
import {contentModels} from '../src/content.js';
import {createApp} from '../src/app.js';
const env=settings(),owner=relationalClient(env.DATABASE_URL),runtime=relationalClient(inject('runtimeURL')),mongo=mongoose.createConnection(env.MONGODB_URI),models=contentModels(mongo),uid='bonus02-integrity-'+randomUUID();
const app=createApp(runtime,async token=>({uid:token==='one'?uid:uid+'-two'}),models);
beforeAll(async()=>{await mongo.asPromise();await models.Content.init();await ensureRoles(owner);for(const id of [uid,uid+'-two'])await owner.user.create({data:{firebaseUid:id,displayName:'Fictional integrity author',roles:{create:{role:{connect:{name:'AUTHOR'}}}}}});});
afterAll(async()=>{await Promise.all([owner.$disconnect(),runtime.$disconnect(),mongo.close()]);});
it('cross-owner and changed-payload UUID reuse conflicts without exposing another owner record',async()=>{
 const input={clientRequestId:randomUUID(),kind:'Post',payload:{text:'Fictional unique owner payload'}};
 await request(app).post('/api/content').set('Authorization','Bearer one').send(input).expect(201);
 const denied=await request(app).post('/api/content').set('Authorization','Bearer two').send(input).expect(409);expect(JSON.stringify(denied.body)).not.toContain(input.payload.text);
 await request(app).post('/api/content').set('Authorization','Bearer one').send({...input,payload:{text:'Changed'}}).expect(409);
 expect(await models.Content.countDocuments({clientRequestId:input.clientRequestId})).toBe(1);
});
it('parameter-shaped hostile filters and unbounded queries reject rather than changing authorization scope',async()=>{
 await request(app).get('/api/content?limit=9999').set('Authorization','Bearer one').expect(400);
 await request(app).get('/api/content?ownerId[$ne]=x').set('Authorization','Bearer one').expect(400);
 await request(app).post('/api/content').set('Authorization','Bearer one').send({clientRequestId:randomUUID(),kind:'Post',payload:{text:{$ne:null}}}).expect(400);
 expect(await runtime.user.count()).toBeGreaterThan(0);
});
