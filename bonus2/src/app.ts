import express from 'express';
import type {PrismaClient} from './generated/prisma/client.js';
import {authenticate,requireRole,type Actor} from './rbac.js';
import {verifyFirebase,type VerifyIdentity} from './identity.js';
import {z} from 'zod';
import {Conflict} from './moderation.js';
import {installContentAPI} from './content-api.js';
import type {ContentModels} from './content.js';
export function createApp(db:PrismaClient,verify:VerifyIdentity=verifyFirebase,models?:ContentModels){
 const app=express();app.disable('x-powered-by');app.use(express.json({limit:'16kb'}));
 app.get('/api/health',(_req,res)=>res.json({ok:true,stores:['postgresql','mongodb']}));
 app.use('/api',authenticate(db,verify));
 app.get('/api/me',(_req,res)=>res.json(res.locals.actor as Actor));
 app.get('/api/editor',requireRole('AUTHOR','MODERATOR'),(_req,res)=>res.json({allowed:true}));
 app.get('/api/admin/roles',requireRole('MODERATOR'),async(_req,res)=>{const roles=await db.role.findMany({where:{name:{in:['READER','AUTHOR','MODERATOR']}},select:{name:true,_count:{select:{users:true}}},orderBy:{name:'asc'}});res.json(roles.map(role=>({name:role.name,members:role._count.users})));});
 if(models)installContentAPI(app,db,models);
 app.use((error:unknown,_req:express.Request,res:express.Response,next:express.NextFunction)=>{if(res.headersSent){next(error);return;}if(error instanceof z.ZodError){res.status(400).json({error:'Invalid request'});return;}if(error instanceof Conflict){res.status(409).json({error:error.message});return;}res.status(503).json({error:'Store operation unavailable'});});
 return app;
}
