import {chromium} from '@playwright/test';import {mkdir,writeFile} from 'node:fs/promises';
const url=process.env.VERIFY_URL??'http://127.0.0.1:4183';const browser=await chromium.launch({channel:process.env.CI?undefined:'msedge'});
try{const context=await browser.newContext();const page=await context.newPage();const received:{status:number;types:string[]}[]=[];
 page.on('response',response=>{if(response.url().includes('/envelope/')){const body=response.request().postData()??'';const types=[...body.matchAll(/"type":"([a-z_]+)"/g)].map(m=>m[1]!).filter((v,i,a)=>a.indexOf(v)===i);received.push({status:response.status(),types});}});
 await page.goto(url+'/?telemetry=verify');await page.getByRole('heading',{name:'The league table'}).waitFor();await page.waitForFunction(()=>window.__HW03_VERIFY__?.vitals.some(v=>v.name==='LCP'),{},{timeout:15000});await page.getByLabel('Your reaction').click();await page.keyboard.type('Controlled interaction for INP');
 await page.waitForFunction(()=>window.__HW03_VERIFY__?.vitals.some(v=>v.name==='INP'),{},{timeout:15000});
 const result=await page.evaluate(async()=>{if(!window.__HW03_VERIFY__)throw new Error('DSN is not configured');return {...await window.__HW03_VERIFY__.send(),vitals:window.__HW03_VERIFY__.vitals};});
 const other=await context.newPage();await other.goto('about:blank');await other.bringToFront();await page.waitForTimeout(1500);
 const final=await page.evaluate(async()=>({flushed:await window.__HW03_VERIFY__?.send(),vitals:window.__HW03_VERIFY__?.vitals}));
 const measured=final.vitals??result.vitals;
 const output={url,eventId:result.eventId,flushed:result.flushed,ingestion:received,vitals:measured,claim:'Actual browser SDK envelope ingestion HTTP acknowledgements; dashboard indexing not independently queried.'};
 console.log(JSON.stringify(output,null,2)); if(!result.flushed||!received.some(r=>r.status===200&&r.types.includes('event'))||!['LCP','INP','CLS'].every(n=>measured.some(v=>v.name===n)))throw new Error('Missing actual error ingestion or measured Web Vital');
 await mkdir('evidence',{recursive:true});await writeFile('evidence/telemetry.json',JSON.stringify(output,null,2));console.log(JSON.stringify(output,null,2));
}finally{await browser.close();}
