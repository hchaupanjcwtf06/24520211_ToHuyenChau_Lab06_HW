import {randomUUID} from 'node:crypto';
import {afterAll,expect,it,inject} from 'vitest';
import {relationalClient} from '../src/prisma.js';
import {settings} from '../src/config.js';
import {appendAudit} from '../src/ledger.js';
const owner=relationalClient(settings().DATABASE_URL),app=relationalClient(inject('runtimeURL'));
afterAll(async()=>{await Promise.all([owner.$disconnect(),app.$disconnect()]);});
it('ordinary runtime login can append/select but cannot update/delete/truncate or alter the ledger',async()=>{
 const actor=await owner.user.create({data:{firebaseUid:'bonus02-ledger-'+randomUUID(),displayName:'Fictional audit actor'}});
 const input={requestId:randomUUID(),targetId:randomUUID(),action:'hide' as const,reason:"Fixture'; DELETE FROM users; --"};
 const audit=await appendAudit(app,actor.id,input);expect(audit.reason).toBe(input.reason);
 for(const sql of ['UPDATE moderation_audit SET reason=\'changed\'','DELETE FROM moderation_audit','TRUNCATE moderation_audit','ALTER TABLE moderation_audit DISABLE TRIGGER ALL'])await expect(app.$executeRawUnsafe(sql)).rejects.toBeTruthy();
 await expect(owner.moderationAudit.update({where:{id:audit.id},data:{reason:'Even ordinary owner DML denied'}})).rejects.toBeTruthy();
 const stored=await app.moderationAudit.findUniqueOrThrow({where:{id:audit.id}});expect(stored.reason).toBe(input.reason);
 const indexes=await owner.$queryRaw<{indexdef:string}[]>`SELECT indexdef FROM pg_indexes WHERE tablename='moderation_audit' AND schemaname='public'`;
 expect(indexes.some(row=>row.indexdef.includes('(target_id, action_timestamp)'))).toBe(true);
 // Immutable fixture retained only until privileged teardown drops this uniquely owned test database.
});
