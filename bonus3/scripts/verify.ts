import {spawn} from 'node:child_process';
import {mkdir,readFile,writeFile,readdir} from 'node:fs/promises';
import {stripVTControlCharacters} from 'node:util';
const npm=process.env.npm_execpath;if(!npm)throw Error('Use npm run verify');
const result=await new Promise<{code:number;output:string}>((resolve,reject)=>{let output='';const child=spawn(process.execPath,[npm,'run','verify:local'],{stdio:['ignore','pipe','pipe']});for(const stream of [child.stdout,child.stderr])stream.on('data',(chunk:Buffer)=>{const text=chunk.toString();output+=text;process.stdout.write(text);});child.once('error',reject);child.once('exit',code=>resolve({code:code??1,output}));});
async function file(name:string):Promise<Record<string,unknown>|null>{try{return JSON.parse(await readFile('evidence/'+name,'utf8'))as Record<string,unknown>;}catch{return null;}}
const container=await file('container.json'),gemini=await file('gemini-live.json'),pr=await file('pr-proof.json'),screenshots=(await readdir('evidence')).filter(name=>/\.png$/.test(name));
const blockers:string[]=[];
if(result.code!==0)blockers.push('Local verification failed');
if(container?.actualDocker!==true||container.healthy!==true)blockers.push('Actual isolated Docker CI proof missing');
if(gemini?.passed!==true)blockers.push('Actual approved official Gemini compatibility integration not verified');
if(!pr?.actualWorkflow||!pr.actualComment)blockers.push('Actual matching PR workflow/Gemini comment not verified');
if(pr?.humanGateVerified!==true)blockers.push('Solo owner PR/CI protection not verified');
if(screenshots.length!==2||!screenshots.includes('01.png')||!screenshots.includes('02.png'))blockers.push('Exactly two genuine required screenshots not complete');
const report={executedAt:new Date().toISOString(),localExitCode:result.code,automatedAcceptancePassed:blockers.length===0,fullyVerified:blockers.length===0,blockers,screenshots,native2026Verified:false,geminiTransport:'User-approved separate official stateless2025 compatibility endpoint',humanApprovalRecorded:false,manualActionsPending:['Repository owner inspects actual evidence and automated review','Owner posts their own confirmation comment','Owner manually merges; Codex never approves or merges'],verificationScope:'Automated technical criteria only; actual human confirmation and merge are explicitly pending'};
await mkdir('evidence',{recursive:true});await writeFile('evidence/verification.json',JSON.stringify(report,null,2)+'\n');await writeFile('evidence/verification.txt',stripVTControlCharacters(result.output).split(/\r?\n/).map(line=>line.trimEnd()).join('\n').trimEnd()+'\n\nActual acceptance gates: '+JSON.stringify(report)+'\n');console.log(JSON.stringify(report));process.exitCode=report.automatedAcceptancePassed?0:1;
