import express from 'express';
import {settings} from './config.js';
import {secureReviewer} from './security.js';
import {browserAuditor} from './audit.js';
import {prContextSchema,type PRContext} from './tools.js';
import {readFile} from 'node:fs/promises';
async function readPR():Promise<PRContext>{try{return prContextSchema.parse(JSON.parse(await readFile('.local/pr-context.json','utf8')));}catch(error){if(!(typeof error==='object'&&error!==null&&'code'in error&&error.code==='ENOENT'))throw error;if(process.env.GITHUB_EVENT_NAME==='pull_request')throw error;return {source:'local_fixture',repository:'hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW',number:0,head_sha:null,title:'Controlled local reviewer fixture',files:['bonus3/preview/index.html']};}}
const env=settings(),reviewer=secureReviewer({token:process.env.MCP_BEARER_TOKEN??'',origin:env.MCP_ALLOWED_ORIGIN},{audit:browserAuditor(env.PREVIEW_ORIGIN),readPR});
const compatibility=secureReviewer({token:process.env.MCP_BEARER_TOKEN??'',origin:env.MCP_ALLOWED_ORIGIN},{audit:browserAuditor(env.PREVIEW_ORIGIN),readPR},'gemini'),app=express();app.disable('x-powered-by');app.use(reviewer.app);app.use(compatibility.app);
const server=app.listen(env.PORT,'127.0.0.1',()=>console.log('Protected read-only Bonus03 MCP HTTP ready on loopback:'+env.PORT));
server.requestTimeout=15000;server.headersTimeout=5000;server.maxConnections=32;
async function close(){server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));await Promise.all([reviewer.close(),compatibility.close()]);}process.once('SIGINT',()=>void close());process.once('SIGTERM',()=>void close());
