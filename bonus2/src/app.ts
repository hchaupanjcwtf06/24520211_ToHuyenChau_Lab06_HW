import express from 'express';
import type {PrismaClient} from './generated/prisma/client.js';
import {authenticate,requireRole,type Actor} from './rbac.js';
import {verifyFirebase,type VerifyIdentity} from './identity.js';
import {z} from 'zod';
import {Conflict,Forbidden} from './moderation.js';
import {installContentAPI} from './content-api.js';
import type {ContentModels} from './content.js';
import type Pusher from 'pusher';
import {feedChannel} from './realtime.js';
import {resolve} from 'node:path';
import {publicConfigSchema} from './ui-contract.js';
export function createApp(db:PrismaClient,verify:VerifyIdentity=verifyFirebase,models?:ContentModels,pusher?:Pusher){
 const app=express();app.disable('x-powered-by');app.use(express.json({limit:'16kb'}));
 app.get('/api/health',(_req,res)=>res.json({ok:true,stores:['postgresql','mongodb']}));
 app.get('/api/public-config',(_req,res)=>res.json(publicConfigSchema.parse({firebase:{apiKey:process.env.VITE_FIREBASE_API_KEY,authDomain:process.env.VITE_FIREBASE_AUTH_DOMAIN,projectId:process.env.VITE_FIREBASE_PROJECT_ID,appId:process.env.VITE_FIREBASE_APP_ID},pusher:{key:process.env.PUSHER_KEY,cluster:process.env.PUSHER_CLUSTER}})));
 app.use('/api',authenticate(db,verify));
 app.get('/api/me',(_req,res)=>res.json(res.locals.actor as Actor));
 app.get('/api/editor',requireRole('AUTHOR','MODERATOR'),(_req,res)=>res.json({allowed:true}));
 app.get('/api/admin/roles',requireRole('MODERATOR'),async(_req,res)=>{const roles=await db.role.findMany({where:{name:{in:['READER','AUTHOR','MODERATOR']}},select:{name:true,_count:{select:{users:true}}},orderBy:{name:'asc'}});res.json(roles.map(role=>({name:role.name,members:role._count.users})));});
 if(models)installContentAPI(app,db,models);
 if(pusher)app.post('/api/pusher/auth',requireRole('READER','AUTHOR','MODERATOR'),express.urlencoded({extended:false,limit:'2kb'}),(req,res)=>{const body=z.object({socket_id:z.string().regex(/^\d+\.\d+$/).max(80),channel_name:z.literal(feedChannel)}).strict().parse(req.body);res.json(pusher.authorizeChannel(body.socket_id,body.channel_name));});
 app.use(express.static(resolve('dist/web'),{index:'index.html',fallthrough:true}));
 app.use((error:unknown,_req:express.Request,res:express.Response,next:express.NextFunction)=>{if(res.headersSent){next(error);return;}if(error instanceof z.ZodError){res.status(400).json({error:'Invalid request'});return;}if(error instanceof Forbidden){res.status(403).json({error:'Moderator permission required'});return;}if(error instanceof Conflict){res.status(409).json({error:error.message});return;}res.status(503).json({error:'Store operation unavailable'});});
 return app;
}
