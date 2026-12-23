import {test,expect} from 'vitest';
import {readFile} from 'node:fs/promises';import {join} from 'node:path';
import {ToolLoopAgent,tool} from 'ai';import {MockLanguageModelV4} from 'ai/test';import {z} from 'zod';
import {ApprovalBroker,boundedApproval,patchApproval} from '../src/approval.js';
import {Patcher,type Proposal} from '../src/patch.js';import {Workspace} from '../src/workspace.js';import {testWorkspace,removeTestWorkspace} from './helpers.js';

test('AI SDK interrupts apply for explicit human approval without executing it',async()=>{
 let writes=0;
 const model=new MockLanguageModelV4({doGenerate:{content:[{type:'tool-call',toolCallId:'apply-1',toolName:'patch',input:'{"action":"apply"}'}],finishReason:{unified:'tool-calls',raw:undefined},usage:{inputTokens:{total:1,noCache:1,cacheRead:0,cacheWrite:0},outputTokens:{total:1,text:0,reasoning:0}},warnings:[]}});
 const agent=new ToolLoopAgent({model,tools:{patch:tool({inputSchema:z.object({action:z.string()}),execute:async()=>{writes++;return 'written';}})},toolApproval:{patch:patchApproval}});
 const result=await agent.generate({prompt:'Apply the proposed fixture patch'});
 expect(result.content.some(p=>p.type==='tool-approval-request')).toBe(true);expect(writes).toBe(0);
});

test('missing, denied, mismatched, consumed and timed-out approval fail closed; exact grant applies',async()=>{
 const root=await testWorkspace();try{
  const broker=new ApprovalBroker(join(root,'.local/approvals'));const patcher=new Patcher(new Workspace(root),p=>broker.consume(p));
  const before=await readFile(join(root,'fixture/broken.html'),'utf8');
  const proposal=await patcher.run({path:'fixture/broken.html',action:'preview'}) as Proposal;
  await expect(patcher.run({path:proposal.path,action:'apply',proposalId:proposal.proposalId})).rejects.toThrow('approval');
  expect(await readFile(join(root,proposal.path),'utf8')).toBe(before);
  await broker.issue({...proposal,afterHash:'0'.repeat(64)});
  await expect(patcher.run({path:proposal.path,action:'apply',proposalId:proposal.proposalId})).rejects.toThrow('approval');
  expect(await boundedApproval(()=>new Promise(()=>{}),5)).toBe(false);
  await broker.issue(proposal);expect((await patcher.run({path:proposal.path,action:'apply',proposalId:proposal.proposalId})).applied).toBe(true);
  expect(await broker.consume(proposal)).toBe(false);
 }finally{await removeTestWorkspace(root);}
});
