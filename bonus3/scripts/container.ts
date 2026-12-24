import {execFileSync,spawn} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {z} from 'zod';
import {containerArguments,previewContainer,previewNetwork} from '../src/container-plan.js';
function docker(args:string[]){try{return execFileSync('docker',args,{encoding:'utf8',timeout:120000,maxBuffer:200000,stdio:['ignore','pipe','pipe']});}catch{throw Error('Docker preview operation failed; no fabricated result');}}
if(process.argv[2]==='stop'){
 try{const saved=z.object({pid:z.number().int().positive(),ip:z.ipv4()}).parse(JSON.parse(await readFile('.local/proxy.json','utf8')));const cmd=await readFile('/proc/'+saved.pid+'/cmdline','utf8');if(cmd.includes(resolve('scripts/preview-proxy.mjs'))&&cmd.includes(saved.ip))process.kill(saved.pid,'SIGTERM');}catch{/* Only a verified own Linux proxy PID may be stopped. */}
 for(const args of [['rm','-f',previewContainer],['network','rm',previewNetwork]])try{docker(args);}catch{/* Only these two owned names. */}
}else{
 const context=process.env.GITHUB_EVENT_NAME==='pull_request'?'.local/pr-source/bonus3/preview':'preview';
 docker(['build','--network=none','-t','bonus03-preview','-f',context+'/Dockerfile',context]);docker(['network','create','--internal',previewNetwork]);docker(containerArguments());
 const inspected=z.array(z.object({Id:z.string(),Config:z.object({User:z.literal('1000:1000')}),HostConfig:z.object({ReadonlyRootfs:z.literal(true),Privileged:z.literal(false),CapDrop:z.array(z.string()),SecurityOpt:z.array(z.string()),Memory:z.literal(134217728),NanoCpus:z.literal(1000000000),PidsLimit:z.literal(64),PortBindings:z.record(z.string(),z.unknown()).nullable()}),NetworkSettings:z.object({Networks:z.record(z.string(),z.object({IPAddress:z.ipv4()}))}),State:z.object({Running:z.literal(true)})})).length(1).parse(JSON.parse(docker(['inspect',previewContainer])))[0]!;
 if(!inspected.HostConfig.CapDrop.includes('ALL')||!inspected.HostConfig.SecurityOpt.some(s=>s.startsWith('no-new-privileges'))||Object.keys(inspected.HostConfig.PortBindings??{}).length)throw Error('Container isolation assertion failed');
 const network=z.array(z.object({Internal:z.literal(true)})).length(1).parse(JSON.parse(docker(['network','inspect',previewNetwork])))[0]!;const ip=inspected.NetworkSettings.Networks[previewNetwork]?.IPAddress;if(!ip)throw Error('Own inspected container IP missing');
 await mkdir('.local',{recursive:true});await mkdir('evidence',{recursive:true});
 const env:Record<string,string>={};for(const name of ['PATH','HOME','LANG'])if(process.env[name])env[name]=process.env[name]!;
 const child=spawn(process.execPath,[resolve('scripts/preview-proxy.mjs'),ip],{detached:true,windowsHide:true,env,stdio:'ignore'});if(!child.pid)throw Error('Own loopback proxy failed');child.unref();await writeFile('.local/proxy.json',JSON.stringify({pid:child.pid,ip}));
 let healthy=false;for(let n=0;n<40;n++){try{const response=await fetch('http://127.0.0.1:4188/health',{signal:AbortSignal.timeout(1000)});const health=z.object({ok:z.literal(true),uid:z.literal(1000)}).parse(await response.json());if(response.ok&&health.ok){healthy=true;break;}}catch{/* Wait only this own preview. */}await new Promise(r=>setTimeout(r,500));}
 if(!healthy){console.error(docker(['logs',previewContainer]));throw Error('Actual isolated preview/proxy health failed');}
 await writeFile('evidence/container.json',JSON.stringify({actualDocker:true,healthy,inspect:inspected,internalNetwork:network.Internal,context,productionSecretsPassed:false,access:'Host-owned127.0.0.1 proxy to inspected private container; no Docker published port, no container egress'},null,2)+'\n');console.log('PASS actual Docker isolated health/non-root/read-only/resources; scoped loopback proxy.');
}
