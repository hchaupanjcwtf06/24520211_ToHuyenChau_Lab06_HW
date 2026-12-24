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
const env=settings(),owner=relationalClient(env.DATABASE_URL),db=relationalClient(inject('runtimeURL')),mongo=mongoose.createConnection(env.MONGODB_URI),models=contentModels(mongo),uid='bonus02-cross-'+randomUUID();let actorId='',moderatorId='';
const app=createApp(db,async token=>({uid:token==='author'?uid:'unknown-fixture-user'}),models);
beforeAll(async()=>{await mongo.asPromise();await models.Content.init();await ensureRoles(owner);actorId=(await owner.user.create({data:{firebaseUid:uid,displayName:'Fictional cross-store author',roles:{create:{role:{connect:{name:'AUTHOR'}}}}}})).id;moderatorId=(await owner.user.create({data:{firebaseUid:uid+'-mod',displayName:'Fictional cross-store moderator',roles:{create:{role:{connect:{name:'MODERATOR'}}}}}})).id;});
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
 expect((await broken.moderate(moderatorId,input)).pending).toBe(true);expect(await db.moderationAudit.count({where:{requestId:input.requestId}})).toBe(1);expect((await models.Content.findById(targetId))?.status).toBe('visible');
 const normal=moderationService(db,models);expect((await normal.moderate(moderatorId,input)).pending).toBe(false);expect(await db.moderationAudit.count({where:{requestId:input.requestId}})).toBe(1);expect((await models.Content.findById(targetId))?.status).toBe('hidden');
 await normal.moderate(moderatorId,{...input,requestId:randomUUID(),action:'restore'});await normal.deliver(input.requestId);expect((await models.Content.findById(targetId))?.status).toBe('visible');
 expect((await normal.reconcile()).examined).toBe(0);
});
it('concurrent same-request moderation appends once; delayed older outbox cannot revert newer visibility',async()=>{
 const targetId=randomUUID();await models.Post.create({_id:targetId,ownerId:actorId,clientRequestId:randomUUID(),payload:{text:'Fictional concurrency story'}});
 const command={requestId:randomUUID(),targetId,action:'hide' as const,reason:'Fictional concurrent decision'};
 const service=moderationService(db,models);await Promise.all([service.moderate(moderatorId,command),service.moderate(moderatorId,command)]);expect(await db.moderationAudit.count({where:{targetId}})).toBe(1);
 const delayed=moderationService(db,models,async()=>{throw Error('Controlled transport failure');});const older={...command,requestId:randomUUID()};await delayed.moderate(moderatorId,older);const newest=await service.moderate(moderatorId,{...command,requestId:randomUUID(),action:'restore'});await service.reconcile();const row=await models.Content.findById(targetId);expect(row?.status).toBe('visible');expect(row?.moderationRevision).toBe(newest.audit.revision);
});
it('core transaction checks moderator membership again and rolls back all SQL intent on denial',async()=>{
 const targetId=randomUUID(),command={requestId:randomUUID(),targetId,action:'hide' as const,reason:'Denied service-boundary fixture'};
 await expect(moderationService(db,models).moderate(actorId,command)).rejects.toThrow('Moderator permission required');expect(await db.moderationAudit.count({where:{requestId:command.requestId}})).toBe(0);expect(await db.moderationState.count({where:{targetId}})).toBe(0);expect(await db.moderationOutbox.count({where:{requestId:command.requestId}})).toBe(0);
});
