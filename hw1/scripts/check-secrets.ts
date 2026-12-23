import 'dotenv/config';
import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';
const root = fileURLToPath(new URL('../../', import.meta.url));
const listed = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '--', 'hw1', 'README.md', 'AI_FAILURE_AUDIT.md', 'AGENTS.md', '.gitignore'], { cwd: root, encoding: 'utf8' }).trim().split(/\r?\n/).filter(Boolean);
const prohibited = /(^Lab06_24520211\/|\/node_modules\/|(^|\/)\.env($|\.(?!example$))|firebase-adminsdk|service[-_]?account.*\.json$|\.(pem|key|p12|pfx)$)/i;
if (listed.some(path => prohibited.test(path))) throw new Error('Prohibited credential/reference path is not ignored');
const secrets = [process.env.CLOUDINARY_API_SECRET, process.env.PUSHER_SECRET].filter((value): value is string => Boolean(value && value.length > 7));
if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  const credential = z.object({ private_key: z.string(), private_key_id: z.string() }).parse(JSON.parse(await readFile(process.env.GOOGLE_APPLICATION_CREDENTIALS, 'utf8')) as unknown);
  secrets.push(credential.private_key, credential.private_key_id);
}
async function bundleFiles(path: string): Promise<string[]> {
  const entries = await readdir(path, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? bundleFiles(join(path, entry.name)) : [join(path, entry.name)]))).flat();
}
const files = [...listed.map(path => resolve(root, path)), ...await bundleFiles(resolve(root, 'hw1/dist'))];
for (const path of files) {
  const content = await readFile(path, 'utf8');
  if (secrets.some(secret => content.includes(secret)) || new RegExp('-----BEGIN ' + '(?:RSA )?' + 'PRIVATE KEY-----').test(content)) throw new Error('Private secret detected in source or bundle');
}
console.info(`PASS secret scan: ${listed.length} source/config paths and built bundle; reference/env/key paths excluded; configured server secrets and Admin private key absent`);
