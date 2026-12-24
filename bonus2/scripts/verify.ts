import {spawn} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';
import {z} from 'zod';
import {stripVTControlCharacters} from 'node:util';
const npm=process.env.npm_execpath;if(!npm)throw Error('Run verification using npm run verify');
async function command(args:string[],echo:boolean){return new Promise<{code:number;text:string}>((resolve,reject)=>{let text='';const child=spawn(process.execPath,[npm!,...args],{stdio:['ignore','pipe','pipe']});for(const output of [child.stdout,child.stderr])output.on('data',(chunk:Buffer)=>{const value=chunk.toString();text+=value;if(echo)process.stdout.write(value);});child.once('error',reject);child.once('exit',code=>resolve({code:code??1,text}));});}
await mkdir('evidence',{recursive:true});await mkdir('.local',{recursive:true});
const functional=await command(['run','verify:functional'],true);const audit=functional.code===0?await command(['audit','--audit-level=high','--json'],false):null;
const auditData=audit?z.object({metadata:z.object({vulnerabilities:z.record(z.string(),z.number())})}).passthrough().parse(JSON.parse(audit.text)):null;
if(audit)await writeFile('.local/audit-final.json',audit.text);
const report={executedAt:new Date().toISOString(),functionalExitCode:functional.code,auditExitCode:audit?.code??null,vulnerabilities:auditData?.metadata.vulnerabilities??null,fullyVerified:functional.code===0&&audit?.code===0};
await writeFile('evidence/verification.json',JSON.stringify(report,null,2)+'\n');
// Strip terminal styling/trailing whitespace only; never filter failures or alter results.
const clean=stripVTControlCharacters(functional.text).split(/\r?\n/).map(line=>line.trimEnd()).join('\n').trimEnd();
await writeFile('evidence/verification.txt',clean+'\n\nActual npm audit --audit-level=high result: '+JSON.stringify(report)+'\n');console.log(JSON.stringify(report));process.exitCode=report.fullyVerified?0:1;
