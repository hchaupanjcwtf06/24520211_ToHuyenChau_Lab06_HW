import {runtimeSettings} from './config.js';
import {connectStores} from './database.js';
import {relationalClient} from './prisma.js';
import {createApp} from './app.js';
const env=runtimeSettings(),stores=await connectStores(env),db=relationalClient(env.DATABASE_URL),app=createApp(db);
const server=app.listen(env.PORT,'127.0.0.1',()=>console.log('Bonus02 listening on loopback:'+env.PORT));
async function close(){server.closeAllConnections();await new Promise<void>(resolve=>server.close(()=>resolve()));await Promise.all([stores.close(),db.$disconnect()]);}
process.once('SIGINT',()=>void close());process.once('SIGTERM',()=>void close());
