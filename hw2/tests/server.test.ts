import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { expect,test } from 'vitest';
test('real stdio initializes and lists exactly 3 annotated tools',async()=>{
 const transport=new StdioClientTransport({command:process.execPath,args:['dist/src/main.js'],stderr:'pipe'});
 let diagnostics='';transport.stderr?.on('data',(data:Buffer)=>{diagnostics+=data.toString();});
 const client=new Client({name:'hw02-test',version:'1.0.0'});
 try{await client.connect(transport);const {tools}=await client.listTools();expect(tools.map(t=>t.name).sort()).toEqual(['audit_wcag_route','propose_a11y_patch','scan_env_secrets']);expect(tools.every(t=>t.inputSchema&&t.outputSchema&&t.annotations)).toBe(true);const call=await client.callTool({name:'scan_env_secrets',arguments:{path:'../denied'}});expect(call.isError).toBe(true);expect(call.structuredContent).toMatchObject({ok:false});expect(diagnostics).toContain('HW02');}finally{await client.close();}
},15000);
