import {Router} from 'express';
import {randomUUID} from 'node:crypto';
import {v2 as cloudinary} from 'cloudinary';
import {z} from 'zod';
import {authenticate} from './auth.js';
import type {Models} from './models.js';
import {providerUrl} from '../../../packages/contracts/src/index.js';
export const mediaRequest=z.strictObject({mime:z.enum(['image/png','image/jpeg','image/webp','video/mp4','video/webm']),bytes:z.number().int().positive().max(15*1024*1024)});
export function provider(){cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET,secure:true});return cloudinary;}
export function mediaRouter(db:Models){const router=Router();router.use(authenticate);
 router.post('/sign',async(req,res)=>{const input=mediaRequest.parse(req.body);const ownerId=req.identity!,now=new Date();if(await db.Media.countDocuments({ownerId,expiresAt:{$gt:now}})>=10){res.status(429).json({error:'Upload limit reached. Please wait.'});return;}
  const grantId=randomUUID(),resourceType=input.mime.startsWith('video/')?'video':'image';
  const params={timestamp:Math.floor(Date.now()/1000),public_id:'s3t-pulse/'+grantId,overwrite:false,allowed_formats:resourceType==='video'?'mp4,webm':'png,jpg,jpeg,webp'};
  const signature=provider().utils.api_sign_request(params,process.env.CLOUDINARY_API_SECRET!);
  await db.Media.create({grantId,ownerId,mime:input.mime,bytes:input.bytes,publicId:params.public_id,resourceType,expiresAt:new Date(Date.now()+600000)});
  res.set('Cache-Control','no-store').json({grantId,endpoint:`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,fields:{...params,signature,api_key:process.env.CLOUDINARY_API_KEY}});
 });
 router.post('/complete',async(req,res)=>{const {grantId}=z.strictObject({grantId:z.uuid()}).parse(req.body);const grant=await db.Media.findOne({grantId,ownerId:req.identity,expiresAt:{$gt:new Date()}});if(!grant){res.status(404).json({error:'Upload grant unavailable'});return;}
  const raw:unknown=await provider().api.resource(grant.publicId!,{resource_type:grant.resourceType});
  const asset=z.object({public_id:z.string(),resource_type:z.enum(['image','video']),format:z.enum(['png','jpg','jpeg','webp','mp4','webm']),bytes:z.number().int().positive().max(15*1024*1024),secure_url:providerUrl}).parse(raw);
  const expected=grant.mime==='image/jpeg'?'jpg':grant.mime!.split('/')[1];
  if(asset.public_id!==grant.publicId||asset.resource_type!==grant.resourceType||asset.bytes!==grant.bytes||asset.format!==expected){res.status(400).json({error:'Uploaded media does not match the approved file'});return;}
  grant.url=asset.secure_url;grant.verified=true;await grant.save();res.json({grantId,url:asset.secure_url,mime:grant.mime,bytes:asset.bytes});
 });return router;
}
