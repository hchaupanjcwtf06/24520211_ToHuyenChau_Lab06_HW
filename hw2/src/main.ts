import { serveStdio, StdioServerTransport } from '@modelcontextprotocol/server/stdio';
import { createToolkit } from './server.js';
process.stderr.write('HW02 MCP stdio ready\n');
serveStdio(()=>createToolkit(),{transport:new StdioServerTransport(process.stdin,process.stdout,{maxBufferSize:1024*1024}),onerror:()=>process.stderr.write('HW02 protocol error\n')});
