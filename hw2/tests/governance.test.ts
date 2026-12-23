import {test,expect} from 'vitest';import {execFileSync} from 'node:child_process';import {removeTestWorkspace} from './helpers.js';
test('credentials, reference and approval state ignored; no forbidden tracked files',async()=>{
 for(const file of ['hw2/.env','hw3/.env','Lab06_24520211/anything','hw2/.local/approvals/test'])expect(execFileSync('git',['check-ignore','--',file],{cwd:'..',encoding:'utf8'}).trim()).toBe(file);
 const tracked=execFileSync('git',['ls-files'],{cwd:'..',encoding:'utf8'}).split(/\r?\n/);
 expect(tracked.filter(f=>f.startsWith('Lab06_24520211/')||/(^|\/)\.env(?:$|\.(?!example$))|\.pem$|\.key$/.test(f))).toEqual([]);
 await expect(removeTestWorkspace('..')).rejects.toThrow('Cleanup path denied');
});
