import type {} from 'lighthouse/types/internal/global.js';import lighthouse from 'lighthouse';import {chromium} from '@playwright/test';import {mkdir,writeFile} from 'node:fs/promises';
import {app} from '../server/index.js';import {once} from 'node:events';
const server=process.env.VERIFY_URL?undefined:app.listen(4183,'127.0.0.1');if(server)await once(server,'listening');
const browser=await chromium.launch({channel:process.env.CI?undefined:'msedge',args:['--remote-debugging-port=9335']});
try{const url=process.env.VERIFY_URL??'http://127.0.0.1:4183';const result=await lighthouse(url,{port:9335,onlyCategories:['accessibility'],output:'json',logLevel:'error'});if(!result)throw new Error('Lighthouse returned no result');
 const report={url:result.lhr.finalDisplayedUrl,fetchTime:result.lhr.fetchTime,lighthouseVersion:result.lhr.lighthouseVersion,accessibility:Math.round((result.lhr.categories.accessibility?.score??0)*100),failedAudits:Object.values(result.lhr.audits).filter(a=>a.score!==null&&a.score<1).map(a=>({id:a.id,title:a.title,score:a.score}))};
 await mkdir('evidence',{recursive:true});await writeFile('evidence/lighthouse.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));if(report.accessibility<95)throw new Error('Accessibility below 95');
}finally{await browser.close();if(server){server.closeAllConnections();await new Promise<void>(done=>server.close(()=>done()));}}
