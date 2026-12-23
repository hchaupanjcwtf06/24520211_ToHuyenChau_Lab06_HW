import { realpath,lstat } from 'node:fs/promises';
import { resolve,relative,isAbsolute,sep } from 'node:path';
import { ToolkitError } from './contracts.js';
export class Workspace {
  constructor(readonly root:string){}
  async path(input:string){
    if(isAbsolute(input)||/^[A-Za-z]:|\\|\0/.test(input))throw new ToolkitError('Path denied');
    const root=await realpath(this.root); const candidate=resolve(root,input);const rel=relative(root,candidate);
    if(rel==='..'||rel.startsWith('..'+sep)||isAbsolute(rel))throw new ToolkitError('Path denied');
    let current=root;for(const part of rel.split(sep).filter(Boolean)){current=resolve(current,part);const stat=await lstat(current);if(stat.isSymbolicLink()||stat.isFile()&&stat.nlink>1)throw new ToolkitError('Linked paths denied');}
    const actual=await realpath(candidate);if(actual!==candidate)throw new ToolkitError('Linked paths denied');return actual;
  }
}
