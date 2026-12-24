import {settings} from './config.js';
import {createReviewer} from './transport.js';
const env=settings(),reviewer=createReviewer();const server=reviewer.app.listen(env.PORT,'127.0.0.1',()=>console.log('Stateless Bonus03 MCP HTTP ready on loopback:'+env.PORT));async function close(){server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));await reviewer.close();}process.once('SIGINT',()=>void close());process.once('SIGTERM',()=>void close());
