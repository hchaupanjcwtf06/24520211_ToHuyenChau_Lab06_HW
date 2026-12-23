import {application} from '../src/api.js';
const server=application().listen(0,'127.0.0.1',()=>{const address=server.address();if(address&&typeof address!=='string')console.log(address.port);});
process.on('SIGTERM',()=>{server.closeAllConnections();server.close(()=>process.exit(0));});
