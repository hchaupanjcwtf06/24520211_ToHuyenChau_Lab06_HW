import {randomUUID} from 'node:crypto';
import {afterAll,expect,it} from 'vitest';
import {relationalClient} from '../src/prisma.js';
import {settings} from '../src/config.js';
const db=relationalClient(settings().DATABASE_URL);
afterAll(()=>db.$disconnect());
it('real migrated foreign keys reject nonexistent membership and unique key rejects repeats',async()=>{
 const uid=randomUUID(),rid=randomUUID();
 await expect(db.userRole.create({data:{userId:uid,roleId:rid}})).rejects.toMatchObject({code:'P2003'});
 await db.$transaction(async tx=>{
  await tx.user.create({data:{id:uid,firebaseUid:'bonus02-test-'+uid,displayName:'Fictional test author'}});
  await tx.role.create({data:{id:rid,name:'test-'+rid.slice(0,12)}});
  await tx.userRole.create({data:{userId:uid,roleId:rid}});
 });
 try{
  await expect(db.userRole.create({data:{userId:uid,roleId:rid}})).rejects.toMatchObject({code:'P2002'});
  const joined=await db.user.findUniqueOrThrow({where:{id:uid},include:{roles:{include:{role:true}}}});
  expect(joined.roles).toHaveLength(1);
  const indexes=await db.$queryRaw<{indexdef:string}[]>`SELECT indexdef FROM pg_indexes WHERE schemaname=current_schema() AND tablename='user_roles'`;
  expect(indexes.some(i=>i.indexdef.includes('(role_id)'))).toBe(true);
  expect(indexes.some(i=>i.indexdef.includes('(user_id)'))).toBe(true);
 }finally{await db.$transaction([db.userRole.deleteMany({where:{userId:uid}}),db.user.delete({where:{id:uid}}),db.role.delete({where:{id:rid}})]);}
},20000);
