import {runtimeSettings} from './config.js';
import {connectStores} from './database.js';
import {relationalClient} from './prisma.js';
import {createApp} from './app.js';
import {contentModels} from './content.js';
import {moderationService} from './moderation.js';
import {publisher,startChangeBridge} from './realtime.js';
const env=runtimeSettings(),stores=await connectStores(env),db=relationalClient(env.DATABASE_URL),models=contentModels(stores.mongo);await models.Content.init();const pusher=publisher(),bridge=await startChangeBridge(models,pusher),app=createApp(db,undefined,models,pusher),moderation=moderationService(db,models);let reconciliation:Promise<unknown>|null=null;
const timer=setInterval(()=>{if(reconciliation)return;reconciliation=moderation.reconcile().catch(()=>console.error('Moderation retry deferred; raw error withheld')).finally(()=>{reconciliation=null;});},3000);timer.unref();
const server=app.listen(env.PORT,'127.0.0.1',()=>console.log('Bonus02 listening on loopback:'+env.PORT));
server.requestTimeout=10000;server.headersTimeout=5000;server.maxRequestsPerSocket=100;
async function close(){clearInterval(timer);server.closeAllConnections();await new Promise<void>(resolve=>server.close(()=>resolve()));await reconciliation;await bridge.close();await Promise.all([stores.close(),db.$disconnect()]);}
process.once('SIGINT',()=>void close());process.once('SIGTERM',()=>void close());
