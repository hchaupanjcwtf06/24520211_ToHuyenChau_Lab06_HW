import {mkdir,writeFile,readFile,rename,unlink,lstat} from 'node:fs/promises';
import {join} from 'node:path';
import {digest,type Proposal} from './patch.js';

export const patchApproval=(input:{action:string})=>input.action==='apply'?'user-approval' as const:'not-applicable' as const;
// Only the trusted launcher can issue grants. No MCP tool exposes this method.
export class ApprovalBroker {
 constructor(private directory:string){}
 private record(p:Proposal){return {proposalId:p.proposalId,path:p.path,beforeHash:p.beforeHash,afterHash:p.afterHash,diffHash:digest(p.diff),expiresAt:p.expiresAt};}
 async issue(p:Proposal){
  if(!/^[a-f0-9]{64}$/.test(p.proposalId)||p.expiresAt<=Date.now())throw new Error('Invalid approval');
  await mkdir(this.directory,{recursive:true});
  await writeFile(join(this.directory,p.proposalId),JSON.stringify(this.record(p)),{flag:'wx',mode:0o600});
 }
 async consume(p:Proposal){
  const source=join(this.directory,p.proposalId),claimed=source+'.consumed';
  try{
   const stat=await lstat(source);if(!stat.isFile()||stat.isSymbolicLink()||stat.nlink!==1||stat.size>2048)return false;
   await rename(source,claimed);
   try{return p.expiresAt>Date.now()&&JSON.stringify(JSON.parse(await readFile(claimed,'utf8')) as unknown)===JSON.stringify(this.record(p));}
   finally{await unlink(claimed);}
  }catch{return false;}
 }
}

export async function boundedApproval(decision:()=>Promise<boolean>,milliseconds=30000){
 let timer:ReturnType<typeof setTimeout>|undefined;
 try{return await Promise.race([decision().catch(()=>false),new Promise<boolean>(resolve=>{timer=setTimeout(()=>resolve(false),milliseconds);})]);}
 finally{if(timer)clearTimeout(timer);}
}
