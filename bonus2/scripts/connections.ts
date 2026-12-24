import {settings} from '../src/config.js';
import {connectStores} from '../src/database.js';
const stores=await connectStores(settings());
try{const pg=await stores.pg.query<{version:string}>('SHOW server_version');const hello=await stores.mongo.db!.admin().command({hello:1}) as {setName?:string};if(!hello.setName)throw Error('Mongo must be a replica set');console.log(JSON.stringify({postgresql:pg.rows[0],mongoReplicaSet:hello.setName,independentConnections:true}));}
finally{await stores.close();console.log('Both database pools closed.');}
