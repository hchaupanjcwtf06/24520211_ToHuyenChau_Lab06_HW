import {mkdtemp,mkdir,writeFile,symlink} from 'node:fs/promises';
import {removeTestWorkspace} from './helpers.js';
import {tmpdir} from 'node:os';import {join} from 'node:path';
import {test,expect} from 'vitest';import {Workspace} from '../src/workspace.js';import {scanSecrets} from '../src/scan.js';
test('AST/regex mask synthetic secret, flag exposed env, reject traversal and links',async()=>{
 const root=await mkdtemp(join(tmpdir(),'hw02-scan-'));const outside=await mkdtemp(join(tmpdir(),'hw02-out-'));
 try{await writeFile(join(root,'clean.ts'),'export const count=1;');expect((await scanSecrets(new Workspace(root),'.')).count).toBe(0);
 const synthetic='SYNTHETIC_VALUE_ONLY_123456789';await writeFile(join(root,'keys.ts'),`const apiKey="${synthetic}";`);await writeFile(join(root,'.env'),`DEMO_SECRET=${synthetic}`);await mkdir(join(root,'node_modules'));await writeFile(join(root,'node_modules','ignored.ts'),`const secret="${synthetic}";`);
 const result=await scanSecrets(new Workspace(root),'.');expect(result.findings.some(f=>f.kind==='ast-secret-literal')).toBe(true);expect(result.findings.some(f=>f.kind==='env-not-ignored')).toBe(true);expect(JSON.stringify(result)).not.toContain(synthetic);expect(result.files).toBe(3);
 await expect(scanSecrets(new Workspace(root),'../outside')).rejects.toThrow('Path denied');await symlink(outside,join(root,'linked'),'junction');await expect(scanSecrets(new Workspace(root),'linked')).rejects.toThrow('Linked');
 }finally{await removeTestWorkspace(root);await removeTestWorkspace(outside);}
});
