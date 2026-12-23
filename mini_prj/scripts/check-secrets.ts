import {execFileSync} from 'node:child_process';import {readFile} from 'node:fs/promises';import {parse} from 'dotenv';
const root='..';const git=(args:string[])=>execFileSync('git',args,{cwd:root,encoding:'utf8',stdio:['pipe','pipe','ignore']});
for(const path of ['mini_prj/.env','Lab06_24520211/'])if(!git(['check-ignore','--',path]).trim())throw new Error('Ignore rule missing');
const values=Object.entries(parse(await readFile('.env'))).filter(([key,value])=>/SECRET|PASSWORD|PRIVATE|TOKEN|GEMINI|RENDER|MONGODB_URI/.test(key)&&value.length>16).map(([,value])=>value);
const staged=git(['diff','--cached','--name-only','-z']).split('\0').filter(Boolean);
for(const path of staged){if(/^Lab06_24520211\/|(^|\/)\.env(?:$|\.(?!example$))|\.pem$|\.key$/.test(path))throw new Error('Forbidden staged path: '+path);if(!path.endsWith('.png')){const content=await readFile('../'+path,'utf8');if(values.some(value=>content.includes(value)))throw new Error('Configured secret found in staged file: '+path);}}
console.log('PASS: staged paths, local configured secret values and Exercise/env ignore rules.');
