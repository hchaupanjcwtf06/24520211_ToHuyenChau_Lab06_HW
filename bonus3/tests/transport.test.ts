import {Client,StreamableHTTPClientTransport} from '@modelcontextprotocol/client';
import {expect,it} from 'vitest';
import {createReviewer,scopeSchema} from '../src/transport.js';
it('actual modern HTTP discovery/list/call is stateless per request and uses protocol/method/name headers',async()=>{
 let instances=0;const service=createReviewer(()=>instances++);const observed:{method:string|undefined;name:string|undefined;version:string|undefined}[]=[];
 const server=service.app.listen(0,'127.0.0.1');await new Promise<void>(r=>server.once('listening',r));const address=server.address();if(!address||typeof address==='string')throw Error('No actual HTTP fixture');const endpoint=new URL('http://127.0.0.1:'+address.port+'/mcp');
 const clients=[new Client({name:'bonus03-test-a',version:'1'},{versionNegotiation:{mode:{pin:'2026-07-28'}}}),new Client({name:'bonus03-test-b',version:'1'},{versionNegotiation:{mode:{pin:'2026-07-28'}}})];
 try{for(const client of clients){await client.connect(new StreamableHTTPClientTransport(endpoint,{fetch:async(input,init)=>{const request=new Request(input,init);observed.push({method:request.headers.get('Mcp-Method')??undefined,name:request.headers.get('Mcp-Name')??undefined,version:request.headers.get('MCP-Protocol-Version')??undefined});const response=await fetch(request);expect(response.headers.get('Mcp-Session-Id')).toBeNull();return response;}}));expect(client.getProtocolEra()).toBe('modern');const listed=await client.listTools();expect(listed.tools.map(tool=>tool.name)).toEqual(['review_scope']);const result=await client.callTool({name:'review_scope',arguments:{}});expect(scopeSchema.parse(result.structuredContent)).toMatchObject({read_only:true,routes:['/','/baseline']});}
  expect(observed.every(r=>r.version==='2026-07-28'&&Boolean(r.method))).toBe(true);expect(observed.some(r=>r.method==='tools/call'&&r.name==='review_scope')).toBe(true);
  expect(instances).toBeGreaterThanOrEqual(6);for(const method of ['GET','DELETE'])expect((await fetch(endpoint,{method})).status).toBe(405);
 }finally{await Promise.all(clients.map(client=>client.close()));server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));await service.close();}
});
