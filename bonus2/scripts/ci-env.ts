import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {z} from 'zod';
if(!process.env.CI)throw Error('CI-only configuration writer');
const input=z.object({values:z.record(z.string(),z.string()),firebaseAdmin:z.object({type:z.literal('service_account'),private_key:z.string(),client_email:z.string()}).passthrough()}).parse(JSON.parse(process.env.BONUS02_SERVICES_JSON??''));
const allow=['PUSHER_APP_ID','PUSHER_KEY','PUSHER_SECRET','PUSHER_CLUSTER','FIREBASE_PROJECT_ID','VITE_FIREBASE_API_KEY','VITE_FIREBASE_AUTH_DOMAIN','VITE_FIREBASE_PROJECT_ID','VITE_FIREBASE_APP_ID'];const lines:string[]=[];
const run=z.string().regex(/^\d{1,20}$/).parse(process.env.GITHUB_RUN_ID);lines.push('PUSHER_CHANNEL=private-bonus02-ci-'+run);
for(const key of allow){const value=input.values[key];if(!value||/[\r\n]/.test(value))throw Error('Missing/invalid service setting');lines.push(key+'='+JSON.stringify(value));}
await mkdir('.local',{recursive:true});await writeFile('.local/firebase.json',JSON.stringify(input.firebaseAdmin),{mode:0o600});lines.push('GOOGLE_APPLICATION_CREDENTIALS='+JSON.stringify(resolve('.local/firebase.json')));await writeFile('.env',lines.join('\n')+'\n',{mode:0o600});console.log('Isolated Bonus02 service settings written to ignored paths; values withheld.');
