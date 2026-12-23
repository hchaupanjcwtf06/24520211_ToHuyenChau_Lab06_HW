import {once} from 'node:events';import {chromium} from 'playwright';import {expect,test} from 'vitest';import {fixtureServer} from '../src/fixture.js';
test('actual Edge renders deliberate and clean fixture routes',async()=>{
 const server=fixtureServer().listen(4182,'127.0.0.1');await once(server,'listening');const browser=await chromium.launch({channel:'msedge'});
 try{const page=await browser.newPage();await page.goto('http://127.0.0.1:4182/broken');expect(await page.getByRole('button',{name:'',exact:true}).count()).toBe(1);expect(await page.locator('h3').count()).toBe(1);await page.goto('http://127.0.0.1:4182/good');expect(await page.getByRole('button',{name:'Save settings'}).count()).toBe(1);expect(await page.getByLabel('Email address').count()).toBe(1);expect(await page.locator('h2').count()).toBe(1);}finally{await browser.close();await new Promise<void>(done=>server.close(()=>done()));}
},20000);
