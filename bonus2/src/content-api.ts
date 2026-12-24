import {randomUUID} from 'node:crypto';
import {z} from 'zod';
import type {Express} from 'express';
import type {PrismaClient} from './generated/prisma/client.js';
import {contentInput,type ContentModels} from './content.js';
import {requireRole,type Actor} from './rbac.js';
import {Conflict,moderationService} from './moderation.js';
export function publicContent(value:unknown){const raw=z.object({_id:z.uuid(),clientRequestId:z.uuid(),ownerId:z.uuid(),kind:z.enum(['Post','Reel','Streak']),payload:z.unknown(),status:z.enum(['visible','hidden']),moderationRevision:z.number().int(),createdAt:z.coerce.date()}).parse(value);const input=contentInput.parse({kind:raw.kind,clientRequestId:raw.clientRequestId,payload:raw.payload});return {id:raw._id,ownerId:raw.ownerId,...input,status:raw.status,revision:raw.moderationRevision,createdAt:raw.createdAt.toISOString()};}
export function installContentAPI(app:Express,db:PrismaClient,models:ContentModels,moderation=moderationService(db,models)){
 app.get('/api/content',requireRole('READER','AUTHOR','MODERATOR'),async(req,res)=>{const actor=res.locals.actor as Actor;const query=z.object({limit:z.coerce.number().int().min(1).max(50).default(20)}).strict().parse(req.query);const rows=await models.Content.find(actor.roles.includes('MODERATOR')?{}:{status:'visible'}).sort({createdAt:-1,_id:-1}).limit(query.limit).lean();res.json(rows.map(publicContent));});
 app.post('/api/content',requireRole('AUTHOR','MODERATOR'),async(req,res)=>{const actor=res.locals.actor as Actor,input=contentInput.parse(req.body);const existing=await models.Content.findOne({clientRequestId:input.clientRequestId}).lean();
  if(existing){const safe=publicContent(existing);if(safe.ownerId!==actor.userId||safe.kind!==input.kind||JSON.stringify(safe.payload)!==JSON.stringify(input.payload))throw new Conflict('Request identifier already used');res.status(200).json(safe);return;}
  try{const fields={_id:randomUUID(),ownerId:actor.userId,clientRequestId:input.clientRequestId};const row=input.kind==='Post'?await models.Post.create({...fields,payload:input.payload}):input.kind==='Reel'?await models.Reel.create({...fields,payload:input.payload}):await models.Streak.create({...fields,payload:input.payload});res.status(201).json(publicContent(row.toObject()));}
  catch(error){if(typeof error==='object'&&error!==null&&'code'in error&&error.code===11000){res.status(409).json({error:'Concurrent request: retry the same identifier'});return;}throw error;}
 });
 app.post('/api/content/:id/moderation',requireRole('MODERATOR'),async(req,res)=>{const targetId=z.uuid().parse(req.params.id),body=z.object({requestId:z.uuid(),action:z.enum(['hide','restore']),reason:z.string().trim().min(3).max(200)}).strict().parse(req.body);if(!await models.Content.exists({_id:targetId})){res.status(404).json({error:'Content unavailable'});return;}const result=await moderation.moderate((res.locals.actor as Actor).userId,{...body,targetId});res.status(result.pending?202:200).json({requestId:result.audit.requestId,revision:result.audit.revision,pending:result.pending});});
 app.get('/api/audit',requireRole('MODERATOR'),async(req,res)=>{const query=z.object({targetId:z.uuid().optional()}).strict().parse(req.query);const rows=await db.moderationAudit.findMany({where:query.targetId?{targetId:query.targetId}:{},orderBy:{actionTimestamp:'desc'},take:50,select:{id:true,requestId:true,targetId:true,actorId:true,action:true,reason:true,revision:true,actionTimestamp:true}});res.json(rows);});
 return moderation;
}
