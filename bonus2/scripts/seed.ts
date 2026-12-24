import {z} from 'zod';
import {settings} from '../src/config.js';
import {relationalClient} from '../src/prisma.js';
import {ensureRoles,roleNames} from '../src/rbac.js';
const env=settings();if(!new URL(env.DATABASE_URL).pathname.startsWith('/bonus02_'))throw Error('Seed only dedicated Bonus02 database');
const users=z.array(z.object({uid:z.string().regex(/^bonus02-demo-[a-zA-Z0-9-]{8,80}$/),displayName:z.string().min(1).max(80),role:z.enum(roleNames)}).strict()).max(6).parse(JSON.parse(process.env.BONUS02_DEMO_USERS??'[]'));
const db=relationalClient(env.DATABASE_URL);
try{await ensureRoles(db);for(const entry of users)await db.$transaction(async tx=>{const user=await tx.user.upsert({where:{firebaseUid:entry.uid},create:{firebaseUid:entry.uid,displayName:entry.displayName},update:{}});const role=await tx.role.findUniqueOrThrow({where:{name:entry.role}});await tx.userRole.upsert({where:{userId_roleId:{userId:user.id,roleId:role.id}},create:{userId:user.id,roleId:role.id},update:{}});});console.log('Fictional Bonus02 demo identities provisioned:',users.length);}finally{await db.$disconnect();}
