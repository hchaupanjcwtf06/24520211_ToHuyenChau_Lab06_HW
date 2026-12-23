import { spawn } from 'node:child_process';
import { expect, test } from 'vitest';
test('compiled process has clean stdout and exits when input closes', async () => {
  const result = await new Promise<{code:number|null;out:string;err:string}>((resolve,reject) => {
    const child=spawn(process.execPath,['dist/src/main.js']); let out=''; let err='';
    child.stdout.on('data',(data:Buffer)=>{out+=data.toString();}); child.stderr.on('data',(data:Buffer)=>{err+=data.toString();});
    child.on('error',reject); child.on('close',code=>resolve({code,out,err})); child.stdin.end();
  });
  expect(result.code).toBe(0); expect(result.out).toBe(''); expect(result.err).toContain('HW02');
});
