import {randomUUID} from 'node:crypto';
import request from 'supertest';
import {afterAll,beforeAll,expect,it} from 'vitest';
import {settings} from '../src/config.js';
import {relationalClient} from '../src/prisma.js';
import {ensureRoles} from '../src/rbac.js';
import {createApp} from '../src/app.js';
const db=relationalClient(settings().DATABASE_URL);const suffix=randomUUID();const uids={reader:'bonus02-fixture-reader-'+suffix,author:'bonus02-fixture-author-'+suffix,moderator:'bonus02-fixture-mod-'+suffix};const ids:string[]=[];
const app=createApp(db,async token=>{if(!(token in uids))throw Error('Unit identity fixture rejected');return {uid:uids[token as keyof typeof uids]};});
beforeAll(async()=>{await ensureRoles(db);for(const [key,uid]of Object.entries(uids)){const user=await db.user.create({data:{firebaseUid:uid,displayName:'Fictional '+key,roles:{create:{role:{connect:{name:key==='reader'?'READER':key==='author'?'AUTHOR':'MODERATOR'}}}}}});ids.push(user.id);}});
afterAll(async()=>{await db.userRole.deleteMany({where:{userId:{in:ids}}});await db.user.deleteMany({where:{id:{in:ids}}});await db.$disconnect();});
it('rejects missing/invalid identity, ignores claimed roles, and enforces PostgreSQL grants',async()=>{
 await request(app).get('/api/editor').expect(401);await request(app).get('/api/me').set('Authorization','Bearer bad').expect(401);
 await request(app).get('/api/editor').set('Authorization','Bearer reader').set('X-Role','MODERATOR').expect(403);
 await request(app).get('/api/editor').set('Authorization','Bearer author').expect(200);
 await request(app).get('/api/admin/roles').set('Authorization','Bearer author').expect(403);
 const result=await request(app).get('/api/admin/roles').set('Authorization','Bearer moderator').expect(200);expect(result.body).toEqual(expect.arrayContaining([expect.objectContaining({name:'MODERATOR'})]));
});
it('revoking the database membership takes effect on the next verified request',async()=>{
 const row=await db.user.findUniqueOrThrow({where:{firebaseUid:uids.author}});await db.userRole.deleteMany({where:{userId:row.id}});
 await request(app).get('/api/editor').set('Authorization','Bearer author').expect(403);
});
