import {config} from 'dotenv';import {createGoogleGenerativeAI} from '@ai-sdk/google';import {resolve} from 'node:path';import {createInterface} from 'node:readline/promises';import {stdin,stdout} from 'node:process';import type {ModelMessage,ToolApprovalResponse} from 'ai';
import {connectToolkit,createAgent} from './agent.js';import {ApprovalBroker,boundedApproval} from './approval.js';
import {patchInput} from './contracts.js';
config({quiet:true});
const key=process.env.GOOGLE_GENERATIVE_AI_API_KEY??process.env.GEMINI_API_KEY;
if(!key)throw new Error('Configure GEMINI_API_KEY locally');
const directory=resolve('.local/approvals');const client=await connectToolkit(resolve(process.env.HW02_WORKSPACE??'.'),directory);
const broker=new ApprovalBroker(directory);const runner=createAgent(createGoogleGenerativeAI({apiKey:key})(process.env.GEMINI_MODEL??'gemini-2.5-flash'),client);
const messages:ModelMessage[]=[{role:'user',content:process.argv.slice(2).join(' ')||'Scan the fixture directory and audit http://127.0.0.1:4182/broken. Report findings; do not apply patches.'}];
try{
 while(runner.steps<15){
  const result=await runner.generate(messages);messages.push(...result.responseMessages);
  if(result.text)stdout.write(result.text+'\n');
  const responses:ToolApprovalResponse[]=[];
  for(const part of result.content){
   if(part.type!=='tool-approval-request'||part.isAutomatic)continue;
   const parsed=part.toolCall.toolName==='propose_a11y_patch'?patchInput.safeParse(part.toolCall.input):undefined;
   const proposal=parsed?.success&&parsed.data.proposalId?runner.proposals.get(parsed.data.proposalId):undefined;
   let approved=false;
   if(proposal&&proposal.expiresAt>Date.now()&&stdin.isTTY){
    stdout.write(`\n${proposal.diff}\nBefore: ${proposal.beforeHash}\nAfter: ${proposal.afterHash}\n`);
    const terminal=createInterface({input:stdin,output:stdout});
    try{approved=await boundedApproval(async()=>await terminal.question(`Type approve ${proposal.proposalId} to apply: `)===`approve ${proposal.proposalId}`);}
    finally{terminal.close();}
    if(approved)await broker.issue(proposal);
   }
   responses.push({type:'tool-approval-response',approvalId:part.approvalId,approved,reason:approved?'Human confirmed exact displayed diff':'Denied, cancelled, non-interactive, or expired'});
   stdout.write(approved?'Human approved exact diff\n':'Approval denied; no grant issued\n');
  }
  if(!responses.length)break;messages.push({role:'tool',content:responses});
 }
 stdout.write(`Agent steps: ${runner.steps}/15\n`);
}catch{process.stderr.write('Agent failed or timed out; no automatic approval granted.\n');process.exitCode=1;}
finally{await client.close();}
