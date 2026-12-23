import {test,expect} from 'vitest';import {once} from 'node:events';import {join} from 'node:path';import {readFile} from 'node:fs/promises';
import {fixtureServer} from '../src/fixture.js';import {auditRoute} from '../src/audit.js';import {Workspace} from '../src/workspace.js';import {Patcher,digest,type Proposal} from '../src/patch.js';import {ApprovalBroker,boundedApproval} from '../src/approval.js';import {testWorkspace,removeTestWorkspace} from './helpers.js';
test('browser baseline → denied unchanged → controlled human-approved diff → clean reaudit',async()=>{
 const root=await testWorkspace();const server=fixtureServer(root).listen(4182,'127.0.0.1');await once(server,'listening');
 try{
  const before=await readFile(join(root,'fixture/broken.html'),'utf8');const baseline=await auditRoute('http://127.0.0.1:4182/broken');expect(baseline.count).toBeGreaterThan(0);
  const broker=new ApprovalBroker(join(root,'.local/approvals'));const patcher=new Patcher(new Workspace(root),p=>broker.consume(p));const proposal=await patcher.run({path:'fixture/broken.html',action:'preview'}) as Proposal;
  await expect(patcher.run({path:proposal.path,action:'apply',proposalId:proposal.proposalId})).rejects.toThrow('approval');expect(digest(await readFile(join(root,proposal.path),'utf8'))).toBe(digest(before));
  // Controlled approval fixture, not a claim of unattended human consent.
  await broker.issue(proposal);await patcher.run({path:proposal.path,action:'apply',proposalId:proposal.proposalId});
  expect((await auditRoute('http://127.0.0.1:4182/broken')).count).toBe(0);expect(digest(await readFile(join(root,proposal.path),'utf8'))).toBe(proposal.afterHash);
  expect(await boundedApproval(async()=>{throw new Error('cancelled');})).toBe(false);
  expect(await broker.consume({...proposal,expiresAt:0})).toBe(false);
 }finally{await new Promise<void>(r=>server.close(()=>r()));await removeTestWorkspace(root);}
},30000);
