import { McpServer } from '@modelcontextprotocol/server';
import { scanInput,auditInput,patchInput,outputSchema,result,failure,ToolkitError } from './contracts.js';
import type { z } from 'zod';
export interface Handlers {
  scan(input:z.infer<typeof scanInput>):Promise<Record<string,unknown>>;
  audit(input:z.infer<typeof auditInput>):Promise<Record<string,unknown>>;
  patch(input:z.infer<typeof patchInput>):Promise<Record<string,unknown>>;
}
const unavailable=async()=>{throw new ToolkitError('Tool implementation not available yet');};
export function createToolkit(handlers:Handlers={scan:unavailable,audit:unavailable,patch:unavailable}) {
  const server=new McpServer({name:'hw02-dev-toolkit',version:'1.0.0'});
  server.registerTool('scan_env_secrets',{description:'Read-only masked source/config secret scan in the human-selected workspace',inputSchema:scanInput,outputSchema,annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:false}},async input=>{try{return result(await handlers.scan(input));}catch(error){return failure(error);}});
  server.registerTool('audit_wcag_route',{description:'Read-only accessibility audit of an allowlisted local fixture route',inputSchema:auditInput,outputSchema,annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:false}},async input=>{try{return result(await handlers.audit(input));}catch(error){return failure(error);}});
  server.registerTool('propose_a11y_patch',{description:'Preview a fixed fixture accessibility diff, or apply the exact proposal only after external human approval',inputSchema:patchInput,outputSchema,annotations:{readOnlyHint:false,destructiveHint:true,openWorldHint:false}},async input=>{try{return result(await handlers.patch(input));}catch(error){return failure(error);}});
  return server;
}
