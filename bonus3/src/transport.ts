import express from 'express';
import {createMcpHandler,McpServer} from '@modelcontextprotocol/server';
import {toNodeHandler} from '@modelcontextprotocol/node';
import {z} from 'zod';
import {settings} from './config.js';
export const scopeSchema=z.object({preview_origin:z.url(),routes:z.array(z.enum(['/','/baseline'])),read_only:z.literal(true)}).strict();
export function createReviewer(onInstance?:()=>void){
 const env=settings();const handler=createMcpHandler(()=>{onInstance?.();const server=new McpServer({name:'bonus03-reviewer',version:'1.0.0'});
  server.registerTool('review_scope',{description:'Read the fixed preview scope. No file, network-origin or repository write operations.',inputSchema:z.object({}).strict(),outputSchema:scopeSchema,annotations:{readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}},async()=>{const result=scopeSchema.parse({preview_origin:env.PREVIEW_ORIGIN,routes:['/','/baseline'],read_only:true});return {content:[{type:'text',text:JSON.stringify(result)}],structuredContent:result};});
  return server;
 },{legacy:'reject',responseMode:'auto',maxRequestBodySize:16384,onerror:()=>console.error('MCP request rejected; private request details withheld.')});
 const app=express();app.disable('x-powered-by');app.get('/health',(_req,res)=>res.json({ok:true,assignment:'bonus03',transport:'streamable-http',protocol:'2026-07-28',stateless:true}));
 const node=toNodeHandler(handler,{maxRequestBodySize:16384,onerror:()=>console.error('MCP HTTP adapter rejected a request; private details withheld.')});app.all('/mcp',(req,res)=>{void node(req,res,req.body).catch(()=>{if(req.aborted||res.writableEnded||res.destroyed)return;if(!res.headersSent)res.status(500).json({error:'Protocol response unavailable'});else res.destroy();});});
 return {app,async close(){await handler.close();}};
}
