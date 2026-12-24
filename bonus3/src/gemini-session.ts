import {spawn} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {secureReviewer} from './security.js';
import {browserEnvironment} from './audit.js';
import {runGemini} from './gemini.js';
import type {ReviewerTools} from './tools.js';
/** Trusted host only: audits are either a local fixture or a verified CI envelope. */
export async function geminiSession(tools:ReviewerTools){
 const token=randomUUID(),origin='http://127.0.0.1:4199';let calls=0;const service=secureReviewer({token,origin},{...tools,audit:async(route,signal)=>{if(++calls>3)throw Error('Model audit budget exceeded');return tools.audit(route,signal);}},'gemini');const listener=service.app.listen(0,'127.0.0.1');await new Promise<void>(r=>listener.once('listening',r));const address=listener.address();if(!address||typeof address==='string')throw Error('No own reviewer listener');
 const tunnel=spawn(process.platform==='win32'?'.local/tools/cloudflared.exe':'.local/tools/cloudflared',['tunnel','--no-autoupdate','--protocol','http2','--url','http://127.0.0.1:'+address.port,'--http-host-header','127.0.0.1:'+address.port],{windowsHide:true,env:browserEnvironment(),stdio:['ignore','pipe','pipe']});let log='';let timer:ReturnType<typeof setTimeout>|undefined;
 try{const endpoint=await new Promise<string>((resolve,reject)=>{timer=setTimeout(()=>reject(Error('Temporary MCP tunnel deadline')),35000);tunnel.once('error',reject);tunnel.once('exit',()=>reject(Error('Temporary MCP tunnel exited')));for(const stream of [tunnel.stdout,tunnel.stderr])stream.on('data',(chunk:Buffer)=>{log=(log+chunk.toString()).slice(-20000);const match=log.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);if(match)resolve(match[0]);});});if(timer)clearTimeout(timer);await new Promise(r=>setTimeout(r,2500));const result=await runGemini(endpoint+'/gemini/mcp',token,origin);if(result.status!=='completed'||calls<1||!result.stepTypes.includes('mcp_server_tool_result')||!result.text)throw Error('Actual Gemini tool synthesis not verified');return {passed:true as const,transport:'official-SDK stateless2025 compatibility endpoint',native2026Verified:false,actualAudits:calls,result};}
 finally{if(timer)clearTimeout(timer);tunnel.kill();listener.closeAllConnections();await new Promise<void>(r=>listener.close(()=>r()));await service.close();}
}
