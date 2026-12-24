import express from 'express';
import {timingSafeEqual} from 'node:crypto';
import {z} from 'zod';
import {createReviewer} from './transport.js';
import type {ReviewerTools} from './tools.js';
const inputSchema=z.object({token:z.string().min(32).refine(v=>!v.startsWith('REPLACE')),origin:z.url().refine(value=>{const parsed=new URL(value);return ['http:','https:'].includes(parsed.protocol)&&parsed.origin===value;}),timeoutMs:z.number().int().min(25).max(30000).default(15000),maximumRequests:z.number().int().min(1).max(100).default(40)});
const rpcSchema=z.object({jsonrpc:z.literal('2.0'),id:z.union([z.string().max(100),z.number()]).optional(),method:z.string().max(60),params:z.record(z.string(),z.unknown()).optional()}).strict();
export function secureReviewer(input:z.input<typeof inputSchema>,tools?:ReviewerTools,mode:'modern'|'gemini'='modern'){
 const options=inputSchema.parse(input),inner=createReviewer(undefined,tools,mode),endpoint=mode==='gemini'?'/gemini/mcp':'/mcp',app=express();app.disable('x-powered-by');app.set('trust proxy',false);let active=0,count=0,windowEnd=Date.now()+60000;
 app.use((req,res,next)=>{res.set({'X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'",'Referrer-Policy':'no-referrer'});if(req.path!==endpoint){next();return;}
  const origin=req.get('Origin');if(origin!==options.origin){res.status(403).json({error:'Origin forbidden'});return;}
  let hostname='';try{hostname=new URL('http://'+req.get('Host')).hostname;}catch{/* Invalid Host remains rejected. */}if(!['127.0.0.1','localhost','[::1]'].includes(hostname)){res.status(403).json({error:'Host forbidden'});return;}
  res.set('Access-Control-Allow-Origin',options.origin);res.vary('Origin');if(req.method==='OPTIONS'){res.set({'Access-Control-Allow-Methods':'POST','Access-Control-Allow-Headers':'Authorization, Content-Type, MCP-Protocol-Version, Mcp-Method, Mcp-Name'}).sendStatus(204);return;}
  const provided=Buffer.from(req.get('Authorization')??''),expected=Buffer.from('Bearer '+options.token);if(provided.length!==expected.length||!timingSafeEqual(provided,expected)){res.set('WWW-Authenticate','Bearer').status(401).json({error:'Reviewer authorization required'});return;}
  if(req.method!=='POST'){res.sendStatus(405);return;}if(mode==='modern'?req.get('MCP-Protocol-Version')!=='2026-07-28':Boolean(req.get('MCP-Protocol-Version')&&!['2025-03-26','2025-06-18','2025-11-25'].includes(req.get('MCP-Protocol-Version')!))){res.status(400).json({error:'Unsupported protocol version'});return;}
  if(Date.now()>=windowEnd){windowEnd=Date.now()+60000;count=0;}if(count>=options.maximumRequests||active>=2){res.set('Retry-After','60').status(429).json({error:'Reviewer request budget exceeded'});return;}count++;active++;
  let released=false;const release=()=>{if(released)return;released=true;active--;clearTimeout(timer);};const timer=setTimeout(()=>{if(!res.headersSent)res.status(504).json({error:'Reviewer deadline exceeded'});req.destroy();},options.timeoutMs);res.once('finish',release);res.once('close',release);next();
 });
 app.use(endpoint,express.json({limit:'16kb',strict:true}));
 app.use((req,res,next)=>{if(req.path!==endpoint){next();return;}const body=rpcSchema.safeParse(req.body);if(!body.success||(mode==='modern'||req.get('Mcp-Method'))&&req.get('Mcp-Method')!==body.data.method){res.status(400).json({error:'Protocol method/header mismatch'});return;}if(!(mode==='modern'?['server/discover','ping','tools/list','tools/call']:['initialize','notifications/initialized','ping','tools/list','tools/call']).includes(body.data.method)){res.status(400).json({error:'Read-only method not supported'});return;}if(body.data.method==='tools/call'){const name=body.data.params?.name;if(typeof name!=='string'||!/^[a-z][a-z0-9_]{0,63}$/.test(name)||(mode==='modern'||req.get('Mcp-Name'))&&req.get('Mcp-Name')!==name){res.status(400).json({error:'Protocol tool/header mismatch'});return;}}if(mode==='gemini'&&body.data.method==='initialize'){const handshake=z.object({protocolVersion:z.enum(['2025-03-26','2025-06-18','2025-11-25']),capabilities:z.record(z.string(),z.unknown()),clientInfo:z.object({name:z.string().max(100),version:z.string().max(40)}).passthrough()}).safeParse(body.data.params);if(!handshake.success){res.status(400).json({error:'Unsupported compatibility handshake'});return;}}next();});
 app.use(inner.app);
 app.use((error:unknown,_req:express.Request,res:express.Response,next:express.NextFunction)=>{if(res.headersSent){next(error);return;}const tooLarge=typeof error==='object'&&error!==null&&'status'in error&&error.status===413;res.status(tooLarge?413:400).json({error:tooLarge?'Request body too large':'Invalid protocol request'});});
 return {app,close:inner.close};
}
