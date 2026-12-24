import {mkdir,writeFile} from 'node:fs/promises';
import {MongoMemoryReplSet} from 'mongodb-memory-server';
if(!process.env.CI)throw Error('CI replica only');
const replica=await MongoMemoryReplSet.create({binary:{version:'8.2.0'},instanceOpts:[{port:27021}],replSet:{count:1,name:'bonus02Local'}});
await mkdir('.local',{recursive:true});await writeFile('.local/mongo-ready','ready');
process.once('SIGTERM',()=>void replica.stop());process.once('SIGINT',()=>void replica.stop());
setInterval(()=>{},60000);
