import {test,expect} from 'vitest';import {once} from 'node:events';import {join} from 'node:path';
import {Client} from '@modelcontextprotocol/client';import {StdioClientTransport} from '@modelcontextprotocol/client/stdio';
import {fixtureServer} from '../src/fixture.js';import {testWorkspace,removeTestWorkspace} from './helpers.js';
test('stdio all three tools, schemas, invalid input, recovery, denial and orderly teardown',async()=>{
 const root=await testWorkspace();const server=fixtureServer(root).listen(4182,'127.0.0.1');await once(server,'listening');
 const transport=new StdioClientTransport({command:process.execPath,args:['dist/src/main.js'],stderr:'pipe',env:{PATH:process.env.PATH??'',HW02_WORKSPACE:root,HW02_APPROVAL_DIR:join(root,'.local/approvals')}});
 let diagnostics='';transport.stderr?.on('data',(b:Buffer)=>{diagnostics+=b.toString();});const client=new Client({name:'integration',version:'1'});
 try{
  await client.connect(transport);expect((await client.listTools()).tools).toHaveLength(3);
  for(const [name,args] of [['scan_env_secrets',{path:'.'}],['audit_wcag_route',{url:'http://127.0.0.1:4182/broken'}],['propose_a11y_patch',{path:'fixture/broken.html',action:'preview'}]] as const){const r=await client.callTool({name,arguments:args});expect(r.isError).not.toBe(true);expect(r.structuredContent).toMatchObject({ok:true});expect(r.content[0]?.type).toBe('text');}
  // Schema failure may be a JSON-RPC rejection or a recoverable tool error, per SDK.
  let rejected=false;try{rejected=(await client.callTool({name:'propose_a11y_patch',arguments:{path:'../../outside',action:'preview'}})).isError===true;}catch{rejected=true;}expect(rejected).toBe(true);
  const denied=await client.callTool({name:'audit_wcag_route',arguments:{url:'https://example.com'}});expect(denied).toMatchObject({isError:true,structuredContent:{ok:false}});
  expect((await client.callTool({name:'scan_env_secrets',arguments:{path:'.'}})).structuredContent).toMatchObject({ok:true});expect(diagnostics).toContain('HW02 MCP');
 }finally{await client.close();await new Promise<void>(r=>server.close(()=>r()));await removeTestWorkspace(root);}
},30000);
