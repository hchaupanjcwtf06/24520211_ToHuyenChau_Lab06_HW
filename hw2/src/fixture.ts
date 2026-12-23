import {createServer} from 'node:http';import {readFile} from 'node:fs/promises';import {resolve} from 'node:path';import {pathToFileURL} from 'node:url';
export function fixtureServer(root=process.cwd()){
 return createServer((req,res)=>{void(async()=>{
  if(!['127.0.0.1','localhost'].includes((req.headers.host??'').split(':')[0]??'')||req.method!=='GET'){res.writeHead(403).end();return;}
  const file=req.url==='/broken'?'broken.html':req.url==='/good'?'good.html':null;
  if(!file){res.writeHead(404).end();return;}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}).end(await readFile(resolve(root,'fixture',file)));
 })().catch(()=>{res.writeHead(500).end('Fixture unavailable');});});
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)fixtureServer().listen(4182,'127.0.0.1',()=>process.stderr.write('HW02 intentional fixture http://127.0.0.1:4182/broken\n'));
