import {chromium} from 'playwright';import AxeBuilder from '@axe-core/playwright';import {ToolkitError} from './contracts.js';
export function localRoute(value:string){const url=new URL(value);if(url.protocol!=='http:'||url.hostname!=='127.0.0.1'||url.port!=='4182'||!['/broken','/good'].includes(url.pathname)||url.username||url.password||url.search||url.hash)throw new ToolkitError('Only the local test fixture on port 4182 is allowed');return url.href;}
export async function auditRoute(value:string,timeout=5000){
 const url=localRoute(value);const browser=await chromium.launch({channel:process.env.CI?'chromium':'msedge'});
 try{const context=await browser.newContext();const page=await context.newPage();await page.route('**/*',route=>{const request=route.request().url();return request===url?route.continue():route.abort();});
  const response=await page.goto(url,{timeout,waitUntil:'domcontentloaded'});if(!response?.ok())throw new ToolkitError('Fixture route unavailable');
  const snapshot=await page.locator('body').ariaSnapshot({timeout});const axe=await new AxeBuilder({page}).analyze();
  const violations=axe.violations.map(v=>({id:v.id,impact:v.impact,count:v.nodes.length,targets:v.nodes.map(n=>n.target)}));
  return {url,count:violations.length,violations,snapshot};
 }catch(error){if(error instanceof ToolkitError)throw error;throw new ToolkitError('Browser audit failed or timed out',{cause:error});}finally{await browser.close();}
}
