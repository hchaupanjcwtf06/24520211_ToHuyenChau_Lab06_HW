import { serveStdio, StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { createToolkit } from './server.js';
import { Workspace } from './workspace.js';
import { scanSecrets } from './scan.js';
import { ToolkitError } from './contracts.js';
const workspace=new Workspace(process.env.HW02_WORKSPACE??process.cwd());
const unavailable=async()=>{throw new ToolkitError('Tool implementation not available yet');};
process.stderr.write('HW02 MCP stdio ready\n');
serveStdio(()=>createToolkit({scan:input=>scanSecrets(workspace,input.path),audit:unavailable,patch:unavailable}),{transport:new StdioServerTransport(process.stdin,process.stdout,{maxBufferSize:1024*1024}),onerror:()=>process.stderr.write('HW02 protocol error\n')});
