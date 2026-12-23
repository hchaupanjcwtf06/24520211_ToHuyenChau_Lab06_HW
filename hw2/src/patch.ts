import {readFile,open,lstat} from 'node:fs/promises';import {createHash,randomBytes} from 'node:crypto';import {createTwoFilesPatch,applyPatch} from 'diff';
import {Workspace} from './workspace.js';import {ToolkitError,patchInput} from './contracts.js';import type {z} from 'zod';
export const digest=(value:string)=>createHash('sha256').update(value).digest('hex');
export interface Proposal {proposalId:string;path:'fixture/broken.html';beforeHash:string;afterHash:string;diff:string;expiresAt:number;}
export type Permit=(proposal:Proposal)=>Promise<boolean>;
export class Patcher {
 private proposals=new Map<string,Proposal&{before:string;after:string}>();
 constructor(readonly workspace:Workspace,private permit:Permit=async()=>false){}
 async run(raw:z.infer<typeof patchInput>){
  const input=patchInput.parse(raw);const target=await this.workspace.path(input.path);
  if(input.action==='preview'){
   const before=await readFile(target,'utf8');if(before.length>16384||/AIza[\w-]{30,}|(?:SECRET|TOKEN|PASSWORD)\s*=/i.test(before))throw new ToolkitError('Unexpected fixture content');
   if(!before.includes('<h3>Settings</h3>')||!before.includes('<input id="email" type="email">')||!before.includes('<button id="save"></button>'))throw new ToolkitError('Fixture no longer matches the known defects');
   const after=before.replace('<h3>Settings</h3>','<h2>Settings</h2>').replace('<input id="email" type="email">','<label for="email">Email address</label><input id="email" type="email">').replace('<button id="save"></button>','<button id="save">Save settings</button>');
   const diff=createTwoFilesPatch(input.path,input.path,before,after,'before','after');if(applyPatch(before,diff)!==after)throw new ToolkitError('Diff validation failed');
   const proposal:Proposal={proposalId:digest(randomBytes(32).toString('hex')+digest(before)+digest(after)),path:input.path,beforeHash:digest(before),afterHash:digest(after),diff,expiresAt:Date.now()+60000};
   if(this.proposals.size>=100)this.proposals.clear();this.proposals.set(proposal.proposalId,{...proposal,before,after});return {...proposal,applied:false};
  }
  const proposal=input.proposalId?this.proposals.get(input.proposalId):undefined;
  if(!proposal||Date.now()>proposal.expiresAt)throw new ToolkitError('Unknown or expired proposal');
  if(digest(await readFile(target,'utf8'))!==proposal.beforeHash)throw new ToolkitError('Stale proposal');
  if(!await this.permit(proposal))throw new ToolkitError('Human approval denied or unavailable');
  if(Date.now()>proposal.expiresAt)throw new ToolkitError('Approval expired');
  const checked=await this.workspace.path(input.path);const expected=await lstat(checked);const handle=await open(checked,'r+');
  try{const actual=await handle.stat();if(actual.ino!==expected.ino||actual.dev!==expected.dev||actual.nlink!==1)throw new ToolkitError('File identity changed');
   const current=await handle.readFile('utf8');if(digest(current)!==proposal.beforeHash||applyPatch(current,proposal.diff)!==proposal.after||digest(proposal.after)!==proposal.afterHash)throw new ToolkitError('Stale or invalid diff');
   await handle.truncate(0);await handle.write(proposal.after,0,'utf8');await handle.sync();this.proposals.delete(proposal.proposalId);
  }finally{await handle.close();}
  return {proposalId:proposal.proposalId,beforeHash:proposal.beforeHash,afterHash:proposal.afterHash,applied:true};
 }
}
