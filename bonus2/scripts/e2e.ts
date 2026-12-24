import {spawn} from 'node:child_process';
import {readFile,writeFile,unlink} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {z} from 'zod';
import {runtimeSettings} from '../src/config.js';
import {connectStores} from '../src/database.js';
import {relationalClient} from '../src/prisma.js';
import {contentModels} from '../src/content.js';
import {createApp} from '../src/app.js';
import {publisher,startChangeBridge} from '../src/realtime.js';
const runId=randomUUID(),env=runtimeSettings(),stores=await connectStores(env),db=relationalClient(env.DATABASE_URL),models=contentModels(stores.mongo);await models.Content.init();const pusher=publisher(),bridge=await startChangeBridge(models,pusher),server=createApp(db,undefined,models,pusher).listen(0,'127.0.0.1');await new Promise<void>(r=>server.once('listening',r));const address=server.address();if(!address||typeof address==='string')throw Error('No isolated E2E listener');
try{const childEnv:NodeJS.ProcessEnv={...process.env,BONUS02_BASE_URL:'http://127.0.0.1:'+address.port,BONUS02_E2E_RUN:runId};delete childEnv.NO_COLOR;const child=spawn(process.execPath,['node_modules/@playwright/test/cli.js','test'],{stdio:'inherit',env:childEnv});const code=await new Promise<number>((resolve,reject)=>{child.once('error',reject);child.once('exit',code=>resolve(code??1));});process.exitCode=code;await writeFile('evidence/e2e-summary.json',JSON.stringify({runId,executedAt:new Date().toISOString(),source:process.env.GITHUB_SHA??null,exitCode:code,browserTests:2,screenshots:0},null,2)+'\n');}
finally{try{const owned=z.object({runId:z.literal(runId),id:z.uuid(),clientRequestId:z.uuid(),ownerId:z.uuid()}).strict().parse(JSON.parse(await readFile('.local/e2e-owned.json','utf8')));const fixture=z.object({users:z.array(z.object({role:z.string(),userId:z.uuid()}))}).parse(JSON.parse(await readFile('.local/demo-users.json','utf8')));if(fixture.users.find(u=>u.role==='AUTHOR')?.userId!==owned.ownerId){console.error('E2E cleanup actor mismatch; no deletion.');process.exitCode=1;}else{await models.Content.deleteOne({_id:owned.id,clientRequestId:owned.clientRequestId,ownerId:owned.ownerId});await unlink('.local/e2e-owned.json');}}catch(error){if(!(typeof error==='object'&&error!==null&&'code'in error&&error.code==='ENOENT')){console.error('Owned E2E cleanup requires inspection; no unrelated data removed.');process.exitCode=1;}}server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));await bridge.close();await Promise.all([db.$disconnect(),stores.close()]);}
