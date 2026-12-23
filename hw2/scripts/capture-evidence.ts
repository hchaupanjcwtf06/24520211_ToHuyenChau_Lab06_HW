import {chromium} from 'playwright';import {once} from 'node:events';import {readFile,writeFile,mkdir,access} from 'node:fs/promises';import {join} from 'node:path';
import {fixtureServer} from '../src/fixture.js';import {connectToolkit} from '../src/agent.js';import {ApprovalBroker} from '../src/approval.js';import {digest,type Proposal} from '../src/patch.js';import {outputSchema} from '../src/contracts.js';import {testWorkspace,removeTestWorkspace} from '../tests/helpers.js';
const root=await testWorkspace();const directory=join(root,'.local/approvals');const server=fixtureServer(root).listen(4182,'127.0.0.1');await once(server,'listening');const client=await connectToolkit(root,directory);
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--remote-debugging-port=9334','--remote-allow-origins=devtools://devtools']});
try{
 await mkdir('evidence',{recursive:true});
 const context=await browser.newContext({viewport:{width:1800,height:1600}});const page=await context.newPage();await page.goto('http://127.0.0.1:4182/broken');
 const session=await context.newCDPSession(page);const {targetInfo}=await session.send('Target.getTargetInfo');const consolePage=await context.newPage();await consolePage.goto(`devtools://devtools/bundled/inspector.html?ws=127.0.0.1:9334/devtools/page/${targetInfo.targetId}&panel=console`);await consolePage.getByRole('textbox',{name:'Console prompt'}).waitFor();
 const scan=await client.callTool({name:'scan_env_secrets',arguments:{path:'.'}});
 await writeFile(join(root,'synthetic.ts'),'const apiKey="SYNTHETIC_ONLY_NOT_A_REAL_KEY_12345";');
 const masked=await client.callTool({name:'scan_env_secrets',arguments:{path:'.'}});const audit=await client.callTool({name:'audit_wcag_route',arguments:{url:'http://127.0.0.1:4182/broken'}});
 const auditData=outputSchema.parse(audit.structuredContent).data;
 const first={source:'Actual MCP v2 stdio client; isolated synthetic fixture',cleanScan:scan.structuredContent,maskedScan:masked.structuredContent,audit:{ok:!audit.isError,count:auditData?.count,violations:auditData?.violations,snapshot:auditData?.snapshot}};
 async function capture(path:string,title:string,value:unknown){try{await access(path);throw new Error('Evidence already exists');}catch(error){if(!(error instanceof Error)||!('code'in error)||error.code!=='ENOENT')throw error;}
  await page.evaluate(({title,value})=>{console.clear();console.log(title);console.log(JSON.stringify(value));},{title,value});await consolePage.getByText(title,{exact:true}).waitFor();await consolePage.screenshot({path});
 }
 await capture('evidence/01.png','HW02 actual stdio scan + browser audit',first);
 const before=digest(await readFile(join(root,'fixture/broken.html'),'utf8'));
 const preview=await client.callTool({name:'propose_a11y_patch',arguments:{path:'fixture/broken.html',action:'preview'}});const proposal=outputSchema.parse(preview.structuredContent).data as unknown as Proposal;
 const args={path:proposal.path,action:'apply',proposalId:proposal.proposalId};const denied=await client.callTool({name:'propose_a11y_patch',arguments:args});const unchanged=digest(await readFile(join(root,proposal.path),'utf8'))===before;
 await new ApprovalBroker(directory).issue(proposal);const applied=await client.callTool({name:'propose_a11y_patch',arguments:args});const reaudit=await client.callTool({name:'audit_wcag_route',arguments:{url:'http://127.0.0.1:4182/broken'}});
 const log=await readFile('evidence/verification.txt','utf16le');
 const second={source:'Actual controlled approval fixture, not unattended human consent',preview:{beforeHash:proposal.beforeHash,afterHash:proposal.afterHash,diff:proposal.diff},denied:denied.structuredContent,deniedHashUnchanged:unchanged,applied:applied.structuredContent,reaudit:reaudit.structuredContent,verification:log.split(/\r?\n/).filter(l=>/passed|agent.test|approval.test|qa.test|Test Files|Tests /.test(l))};
 await capture('evidence/02.png','HW02 approval, exact diff, reaudit + measured regression output',second);
 await writeFile('evidence/results.json',JSON.stringify({first,second},null,2));
}finally{await browser.close();await client.close();await new Promise<void>(r=>server.close(()=>r()));await removeTestWorkspace(root);}
