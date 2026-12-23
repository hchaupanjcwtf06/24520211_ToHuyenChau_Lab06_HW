import { readdir,readFile,lstat } from 'node:fs/promises';
import { join,relative,extname,basename } from 'node:path';
import { execFileSync } from 'node:child_process';
import ts from 'typescript';
import { Workspace } from './workspace.js';
import { ToolkitError } from './contracts.js';
export async function scanSecrets(workspace:Workspace,path:string){
 const start=await workspace.path(path);const findings:{path:string;line:number;kind:string;value:string}[]=[];let files=0;
 const report=(file:string,line:number,kind:string)=>{const item={path:relative(workspace.root,file).replaceAll('\\','/'),line,kind,value:'[redacted]'};if(!findings.some(f=>f.path===item.path&&f.line===line&&f.kind===kind))findings.push(item);};
 async function visit(file:string):Promise<void>{
  const stat=await lstat(file);if(stat.isSymbolicLink()||stat.nlink>1&&stat.isFile())return;
  if(stat.isDirectory()){if(['node_modules','.git','.local','dist','evidence','test-results'].includes(basename(file)))return;for(const entry of await readdir(file))await visit(join(file,entry));return;}
  if(!['.ts','.tsx','.js','.mjs','.cjs','.json','.yaml','.yml','.toml'].includes(extname(file))&&!basename(file).startsWith('.env'))return;
  if(++files>1000)throw new ToolkitError('Scan file limit exceeded');if(stat.size>262144)return;
  const text=await readFile(file,'utf8');const lines=text.split(/\r?\n/);
  if(basename(file).startsWith('.env')&&!file.endsWith('.example')){
   let ignored=false;try{execFileSync('git',['check-ignore','--quiet','--',file],{cwd:workspace.root,stdio:'ignore'});ignored=true;}catch{/* A non-Git fixture has no ignore protection. */}
   if(!ignored)report(file,1,'env-not-ignored');
  }
  lines.forEach((line,index)=>{if(/AIza[\w-]{30,}|(?:sk|ghp|github_pat)[_-][A-Za-z0-9_]{20,}|-----BEGIN (?:RSA )?PRIVATE KEY-----/.test(line)||/^\s*[A-Z_]*(?:KEY|TOKEN|SECRET|PASSWORD)[A-Z_]*\s*=\s*["']?[^\s"']{12,}/.test(line))report(file,index+1,'credential-pattern');});
  if(/\.[cm]?[jt]sx?$/.test(file)){
   const source=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
   const walk=(node:ts.Node)=>{if(ts.isVariableDeclaration(node)||ts.isPropertyAssignment(node)){const value=node.initializer;const name=node.name.getText(source);if(/secret|token|api.?key|password/i.test(name)&&value&&ts.isStringLiteralLike(value)&&value.text.length>=12)report(file,source.getLineAndCharacterOfPosition(node.getStart(source)).line+1,'ast-secret-literal');}ts.forEachChild(node,walk);};walk(source);
  }
 }
 await visit(start);return {files,findings,count:findings.length};
}
