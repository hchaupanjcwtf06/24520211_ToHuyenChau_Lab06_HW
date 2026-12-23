import {readFile,writeFile,mkdir,rename} from 'node:fs/promises';import {dirname} from 'node:path';import {seed,snapshotSchema,type Snapshot} from '../src/domain/models.js';
export class Store {
 private queue:Promise<unknown>=Promise.resolve();constructor(readonly file:string){}
 async read():Promise<Snapshot>{try{return snapshotSchema.parse(JSON.parse(await readFile(this.file,'utf8')));}catch(error){if(error instanceof Error&&'code'in error&&error.code==='ENOENT')return seed();throw new Error('Stored data unavailable',{cause:error});}}
 update(change:(current:Snapshot)=>Snapshot):Promise<Snapshot>{const operation=this.queue.then(async()=>{const next=snapshotSchema.parse(change(await this.read()));await mkdir(dirname(this.file),{recursive:true});await writeFile(this.file+'.tmp',JSON.stringify(next),{mode:0o600});await rename(this.file+'.tmp',this.file);return next;});this.queue=operation.catch(()=>{});return operation;}
}
