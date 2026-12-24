import {randomUUID} from 'node:crypto';
import mongoose from 'mongoose';
import request from 'supertest';
import {afterAll,beforeAll,expect,it,inject} from 'vitest';
import {settings} from '../src/config.js';
import {relationalClient} from '../src/prisma.js';
import {ensureRoles} from '../src/rbac.js';
import {contentModels} from '../src/content.js';
import {moderationService} from '../src/moderation.js';
import {createApp} from '../src/app.js';
const env=settings(),owner=relationalClient(env.DATABASE_URL),db=relationalClient(inject('runtimeURL')),mongo=mongoose.createConnection(env.MONGODB_URI),models=contentModels(mongo),uid='bonus02-cross-'+randomUUID();let actorId='';
const app=createApp(db,async token=>({uid:token==='author'?uid:'unknown-fixture-user'}),models);
beforeAll(async()=>{await mongo.asPromise();await models.Content.init();await ensureRoles(owner);actorId=(await owner.user.create({data:{firebaseUid:uid,displayName:'Fictional cross-store author',roles:{create:{role:{connect:{name:'AUTHOR'}}}}}})).id;});
afterAll(async()=>{await Promise.all([db.$disconnect(),owner.$disconnect(),mongo.close()]);});
it('denied moderation writes neither store, while content retry is idempotent and bound to server actor',async()=>{
 const input={kind:'Post',clientRequestId:randomUUID(),payload:{text:'Fictional cross-store story'}};const first=await request(app).post('/api/content').set('Authorization','Bearer author').send(input).expect(201);const id=first.body.id as string;expect(first.body.ownerId).toBe(actorId);
 await request(app).post('/api/content').set('Authorization','Bearer author').send(input).expect(200);
 await request(app).post('/api/content/'+id+'/moderation').set('Authorization','Bearer author').send({requestId:randomUUID(),action:'hide',reason:'Denied role'}).expect(403);
 expect(await db.moderationAudit.count({where:{targetId:id}})).toBe(0);expect((await models.Content.findById(id))?.status).toBe('visible');expect(await models.Content.countDocuments({clientRequestId:input.clientRequestId})).toBe(1);
});
it('Mongo failure leaves committed audit and recoverable outbox; retries never duplicate or revert newer state',async()=>{
 const targetId=randomUUID();await models.Post.create({_id:targetId,ownerId:actorId,clientRequestId:randomUUID(),payload:{text:'Fictional recovery story'}});
 const broken=moderationService(db,models,async()=>{throw Error('Explicit test-only Mongo failure');});const input={requestId:randomUUID(),targetId,action:'hide' as const,reason:'Fictional moderation fixture'};
 expect((await broken.moderate(actorId,input)).pending).toBe(true);expect(await db.moderationAudit.count({where:{requestId:input.requestId}})).toBe(1);expect((await models.Content.findById(targetId))?.status).toBe('visible');
 const normal=moderationService(db,models);expect((await normal.moderate(actorId,input)).pending).toBe(false);expect(await db.moderationAudit.count({where:{requestId:input.requestId}})).toBe(1);expect((await models.Content.findById(targetId))?.status).toBe('hidden');
 await normal.moderate(actorId,{...input,requestId:randomUUID(),action:'restore'});await normal.deliver(input.requestId);expect((await models.Content.findById(targetId))?.status).toBe('visible');
 expect((await normal.reconcile()).examined).toBe(0);
});
