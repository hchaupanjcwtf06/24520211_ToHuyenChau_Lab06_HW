import type {RequestHandler} from 'express';
import type {PrismaClient} from './generated/prisma/client.js';
import type {VerifyIdentity} from './identity.js';
export const roleNames=['READER','AUTHOR','MODERATOR'] as const;
export type RoleName=typeof roleNames[number];
export type Actor={userId:string;uid:string;displayName:string;roles:RoleName[]};
export function authenticate(db:PrismaClient,verify:VerifyIdentity):RequestHandler{
 return async(req,res,next)=>{
  const header=req.get('Authorization');if(!header||header.length>8192||!/^Bearer [^\s]+$/.test(header)){res.status(401).json({error:'Verified sign-in required'});return;}
  let uid:string;try{uid=(await verify(header.slice(7))).uid;if(!uid||uid.length>128)throw Error('Invalid UID');}catch{res.status(401).json({error:'Verified sign-in required'});return;}
  try{const user=await db.user.findUnique({where:{firebaseUid:uid},include:{roles:{include:{role:true}}}});if(!user){res.status(403).json({error:'No provisioned access'});return;}
   const roles=user.roles.map(row=>row.role.name).filter((name):name is RoleName=>roleNames.some(role=>role===name));
   const actor:Actor={userId:user.id,uid,displayName:user.displayName,roles};res.locals.actor=actor;next();
  }catch{res.status(503).json({error:'Authorization store unavailable'});}
 };
}
export function requireRole(...allowed:RoleName[]):RequestHandler{return(_req,res,next)=>{const actor=res.locals.actor as Actor|undefined;if(!actor){res.status(401).json({error:'Verified sign-in required'});return;}if(!actor.roles.some(role=>allowed.includes(role))){res.status(403).json({error:'Insufficient permission'});return;}next();};}
export async function ensureRoles(db:PrismaClient){for(const name of roleNames)await db.role.upsert({where:{name},create:{name},update:{}});}
