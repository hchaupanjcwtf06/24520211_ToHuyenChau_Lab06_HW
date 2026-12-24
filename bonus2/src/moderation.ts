import type {PrismaClient} from './generated/prisma/client.js';
import type {ContentModels} from './content.js';
import {moderationSchema} from './ledger.js';
import type {z} from 'zod';
export class Conflict extends Error{}
export class Forbidden extends Error{}
type ApplyMongo=(targetId:string,status:'hidden'|'visible',revision:number)=>Promise<void>;
export function moderationService(db:PrismaClient,models:ContentModels,applyOverride?:ApplyMongo){
 const applyMongo:ApplyMongo=applyOverride??(async(targetId,status,revision)=>{await models.Content.updateOne({_id:targetId,moderationRevision:{$lt:revision}},{$set:{status,moderationRevision:revision}},{runValidators:true});if(!await models.Content.exists({_id:targetId,moderationRevision:{$gte:revision}}))throw Error('Content unavailable for reconciliation');});
 async function deliver(requestId:string){const row=await db.moderationOutbox.findUniqueOrThrow({where:{requestId}});if(row.processedAt)return true;
  await db.moderationOutbox.update({where:{requestId},data:{attempts:{increment:1}}});
  try{await applyMongo(row.targetId,row.desiredStatus==='hidden'?'hidden':'visible',row.revision);await db.moderationOutbox.update({where:{requestId},data:{processedAt:new Date()}});return true;}catch{return false;}
 }
 async function moderate(actorId:string,input:z.infer<typeof moderationSchema>){const command=moderationSchema.parse(input);
  const audit=await db.$transaction(async tx=>{
   if(!await tx.userRole.count({where:{userId:actorId,role:{name:'MODERATOR'}}}))throw new Forbidden('Moderator permission required');
   await tx.moderationState.upsert({where:{targetId:command.targetId},create:{targetId:command.targetId},update:{}});
   await tx.$queryRaw`SELECT revision FROM moderation_state WHERE target_id=${command.targetId}::uuid FOR UPDATE`;
   const existing=await tx.moderationAudit.findUnique({where:{requestId:command.requestId}});
   if(existing){if(existing.actorId!==actorId||existing.targetId!==command.targetId||existing.action!==command.action||existing.reason!==command.reason)throw new Conflict('Request identifier already used');return existing;}
   const state=await tx.moderationState.update({where:{targetId:command.targetId},data:{revision:{increment:1}}});
   const entry=await tx.moderationAudit.create({data:{...command,actorId,revision:state.revision}});
   await tx.moderationOutbox.create({data:{requestId:command.requestId,targetId:command.targetId,revision:state.revision,desiredStatus:command.action==='hide'?'hidden':'visible'}});return entry;
  });
  return {audit,pending:!await deliver(command.requestId)};
 }
 async function reconcile(){const pending=await db.moderationOutbox.findMany({where:{processedAt:null},orderBy:{createdAt:'asc'},take:20});let delivered=0;for(const row of pending)if(await deliver(row.requestId))delivered++;return {examined:pending.length,delivered};}
 return {moderate,deliver,reconcile};
}
