import {randomUUID} from 'node:crypto';
import {mkdir,readFile,writeFile,unlink} from 'node:fs/promises';
import {applicationDefault,getApps,initializeApp} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
import mongoose from 'mongoose';
import {z} from 'zod';
import {settings} from '../src/config.js';
import {relationalClient} from '../src/prisma.js';
import {ensureRoles} from '../src/rbac.js';
import {contentModels} from '../src/content.js';
const filename='.local/demo-users.json';
const schema=z.object({owner:z.literal('bonus02-demo-v1'),createdAt:z.number(),users:z.array(z.object({uid:z.string().regex(/^bonus02-demo-[a-f0-9-]{36}$/),email:z.string().email(),password:z.string(),name:z.string(),role:z.enum(['READER','AUTHOR','MODERATOR']),userId:z.uuid().optional()})).length(3),contentIds:z.array(z.uuid())});
const env=settings();if(!new URL(env.DATABASE_URL).pathname.startsWith('/bonus02_')||!new URL(env.MONGODB_URI).pathname.startsWith('/bonus02_'))throw Error('Dedicated Bonus02 databases required');
const db=relationalClient(env.DATABASE_URL),mongo=await mongoose.createConnection(env.MONGODB_URI).asPromise(),models=contentModels(mongo),identity=getAuth(getApps().find(a=>a.name==='bonus02-demo')??initializeApp({credential:applicationDefault()},'bonus02-demo'));
async function save(data:z.infer<typeof schema>){await mkdir('.local',{recursive:true});await writeFile(filename,JSON.stringify(data,null,2),{mode:0o600});}
try{
 if(process.argv.includes('--cleanup')){const data=schema.parse(JSON.parse(await readFile(filename,'utf8')));for(const entry of data.users){try{const user=await identity.getUser(entry.uid);const created=Date.parse(user.metadata.creationTime);if(user.email!==entry.email||Math.abs(created-data.createdAt)>120000)throw Error('Owned fixture identity verification failed');await identity.deleteUser(entry.uid);}catch(error){if(!(typeof error==='object'&&error!==null&&'code'in error&&error.code==='auth/user-not-found'))throw error;}if(entry.userId)await db.userRole.deleteMany({where:{userId:entry.userId}});}await models.Content.deleteMany({_id:{$in:data.contentIds},ownerId:{$in:data.users.flatMap(u=>u.userId?[u.userId]:[])}});await unlink(filename);console.log('Only owned temporary demo Firebase identities/content/access removed; immutable audit/actor history retained.');}
 else{let existing=false;try{schema.parse(JSON.parse(await readFile(filename,'utf8')));existing=true;}catch(error){if(!(typeof error==='object'&&error!==null&&'code'in error&&error.code==='ENOENT'))throw error;}if(existing)console.log('Owned demo metadata already exists; reuse local accounts without duplication.');else{
  const data:z.infer<typeof schema>={owner:'bonus02-demo-v1',createdAt:Date.now(),users:(['READER','AUTHOR','MODERATOR']as const).map(role=>{const uid='bonus02-demo-'+randomUUID();return {uid,email:uid+'@example.com',password:'B02!'+randomUUID(),name:role==='READER'?'Mira Reader':role==='AUTHOR'?'Rowan Author':'Alex Moderator',role};}),contentIds:[]};await save(data);await ensureRoles(db);
  for(const entry of data.users){await identity.createUser({uid:entry.uid,email:entry.email,password:entry.password});entry.userId=(await db.user.create({data:{firebaseUid:entry.uid,displayName:entry.name,roles:{create:{role:{connect:{name:entry.role}}}}}})).id;await save(data);}
  const ownerId=data.users.find(u=>u.role==='AUTHOR')!.userId!;await models.Content.init();
  for(const kind of ['Post','Reel','Streak']as const){const id=randomUUID();data.contentIds.push(id);await save(data);const fields={_id:id,clientRequestId:randomUUID(),ownerId};if(kind==='Post')await models.Post.create({...fields,payload:{text:'The waterfront archive opens its fictional community desk.'}});else if(kind==='Reel')await models.Reel.create({...fields,payload:{caption:'A silent six-second study of an imaginary city',durationSeconds:6,frameRate:60}});else await models.Streak.create({...fields,payload:{team:'Fictional Lake FC',consecutiveLosses:3,matchIds:[randomUUID(),randomUUID(),randomUUID()]}});}
  console.log('Three fictional Firebase identities/PG roles and three Mongo records ready. Credentials stay only in ignored .local/demo-users.json.');
 }}
}finally{await Promise.all([db.$disconnect(),mongo.close()]);}
