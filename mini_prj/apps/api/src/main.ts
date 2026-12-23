import {startRealtime} from './realtime.js';
import {config} from 'dotenv';import {database} from './models.js';import {createApi} from './app.js';
config({quiet:true});if(!process.env.MONGODB_URI)throw new Error('Configure MONGODB_URI');
const db=await database(process.env.MONGODB_URI),app=createApi(db);const realtime=await startRealtime(db);const server=app.listen(Number(process.env.PORT??4190),'0.0.0.0');
for(const signal of ['SIGTERM','SIGINT'] as const)process.on(signal,()=>{server.closeAllConnections();server.close(()=>{void realtime.close().then(()=>db.connection.close()).then(()=>process.exit(0));});});
