import {mkdir,writeFile} from 'node:fs/promises';
import {expect,it} from 'vitest';
import {previewServer} from '../preview/server.mjs';
import {auditSchema,browserAuditor} from '../src/audit.js';
it('real accessibility snapshots/AX tree detect seeded unnamed button; real Chrome traces and available vitals are retained',async()=>{
 const server=previewServer().listen(0,'127.0.0.1');await new Promise<void>(r=>server.once('listening',r));const address=server.address();if(!address||typeof address==='string')throw Error('No own preview');
 try{const audit=browserAuditor('http://127.0.0.1:'+address.port),candidate=auditSchema.parse(await audit('/')),baseline=auditSchema.parse(await audit('/baseline'));await mkdir('.local',{recursive:true});await writeFile('.local/audit-diagnostic.json',JSON.stringify({candidate,baseline},null,2));expect(candidate.violations.some(v=>v.id==='button-name')).toBe(true);expect(baseline.violations.some(v=>v.id==='button-name')).toBe(false);expect(candidate.snapshot).toContain('Small observations.');expect(candidate.axNodeCount).toBeGreaterThan(5);expect(candidate.trace.events).toBeGreaterThan(0);expect(candidate.trace.lcpCandidates).toBeGreaterThan(0);expect(candidate.metrics.LCP).not.toBeNull();expect(candidate.browserIssues).toEqual([]);expect(baseline.browserIssues).toEqual([]);await expect(audit('https://untrusted.invalid')).rejects.toThrow();await mkdir('evidence',{recursive:true});await writeFile('evidence/browser-audits.json',JSON.stringify({execution:'actual local Node preview, no Docker claim',candidate,baseline},null,2)+'\n');
 }finally{server.closeAllConnections();await new Promise<void>(r=>server.close(()=>r()));}
},45000);
