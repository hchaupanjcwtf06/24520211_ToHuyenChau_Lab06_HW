import express from 'express';import {resolve} from 'node:path';
const app=express();app.disable('x-powered-by');app.get('/',(_req,res)=>res.sendFile(resolve(process.env.PULSE_QA_ROOT??process.cwd(),'packages/mcp-audit/fixture/broken.html')));app.listen(4195,'127.0.0.1');
