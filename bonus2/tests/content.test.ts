import {randomUUID} from 'node:crypto';
import mongoose from 'mongoose';
import {afterAll,beforeAll,expect,it} from 'vitest';
import {contentInput,contentModels} from '../src/content.js';
import {settings} from '../src/config.js';
const connection=mongoose.createConnection(settings().MONGODB_URI);const models=contentModels(connection),ownerId=randomUUID();
beforeAll(async()=>{await connection.asPromise();await models.Content.init();});afterAll(()=>connection.close());
it('stores three polymorphic payloads with timestamps and actual indexes; global request duplicate rejected',async()=>{
 const id=randomUUID();const post=await models.Post.create({_id:randomUUID(),clientRequestId:id,ownerId,payload:{text:'Fictional bridge post'}});expect(post.createdAt).toBeInstanceOf(Date);
 await models.Reel.create({_id:randomUUID(),clientRequestId:randomUUID(),ownerId,payload:{caption:'Original silent demo metadata',durationSeconds:6,frameRate:60}});
 await models.Streak.create({_id:randomUUID(),clientRequestId:randomUUID(),ownerId,payload:{team:'Fictional Lake FC',consecutiveLosses:3,matchIds:[randomUUID()]}});
 await expect(models.Reel.create({_id:randomUUID(),clientRequestId:id,ownerId,payload:{caption:'Duplicate request across type',durationSeconds:6,frameRate:60}})).rejects.toMatchObject({code:11000});
 const indexes=await models.Content.collection.indexes();expect(indexes.some(i=>i.key.createdAt===-1)).toBe(true);expect(indexes.some(i=>i.key.clientRequestId===1&&i.unique)).toBe(true);
 expect(await models.Content.countDocuments({ownerId})).toBe(3);
});
it('Zod rejects cross-type/unknown fields and ODM independently rejects malformed payload',async()=>{
 expect(contentInput.safeParse({kind:'Post',clientRequestId:randomUUID(),payload:{durationSeconds:6}}).success).toBe(false);
 expect(contentInput.safeParse({kind:'Post',clientRequestId:randomUUID(),payload:{text:'Valid'},ownerId}).success).toBe(false);
 await expect(models.Streak.create({_id:randomUUID(),clientRequestId:randomUUID(),ownerId,payload:{team:'Imaginary',consecutiveLosses:99,matchIds:[]}})).rejects.toThrow();
});
