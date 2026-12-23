import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { stripVTControlCharacters } from 'node:util';

const names = ['typecheck', 'lint', 'test', 'test:e2e', 'build', 'check:secrets', 'test:auth:live', 'test:upload:live'];
const checks: { command: string; exitCode: number; durationMs: number }[] = [];
let transcript = `HW1 final verification · ${new Date().toISOString()}\n`;
for (const name of names) {
  const command = `npm.cmd run ${name}`;
  const start = Date.now();
  console.info(`\n$ ${command}`); transcript += `\n$ ${command}\n`;
  const exitCode = await new Promise<number>((resolve, reject) => {
    const child = spawn(process.env.ComSpec ?? 'cmd.exe', ['/d', '/s', '/c', command], { stdio: ['ignore', 'pipe', 'pipe'] });
    child.on('error', reject);
    for (const stream of [child.stdout, child.stderr]) stream?.on('data', (chunk: Buffer) => { process.stdout.write(chunk); transcript += stripVTControlCharacters(chunk.toString()); });
    child.on('close', code => resolve(code ?? 1));
  });
  checks.push({ command, exitCode, durationMs: Date.now() - start });
  if (exitCode !== 0) break;
}
await mkdir('evidence', { recursive: true }); await mkdir('.local', { recursive: true });
await writeFile('evidence/verification.txt', transcript, 'utf8');
await writeFile('.local/verification.json', JSON.stringify({ capturedAt: new Date().toISOString(), checks }, null, 2), 'utf8');
if (checks.length !== names.length || checks.some(check => check.exitCode !== 0)) process.exitCode = 1;
else console.info('PASS all 8 final verification commands; raw output saved to evidence/verification.txt');
