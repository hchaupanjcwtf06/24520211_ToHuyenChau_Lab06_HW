import {config} from 'dotenv';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {z} from 'zod';
config({quiet:true});config({path:'../hw3/.env',quiet:true});
const key=process.env.RENDER_API_KEY;if(!key)throw Error('Missing local Render API key');
const name='miniproject-s3t-pulse-24520211';
const serviceSchema=z.object({id:z.string(),name:z.string(),serviceDetails:z.object({plan:z.string(),url:z.string().optional()})});
async function request(path:string,body?:unknown):Promise<unknown>{const r=await fetch('https://api.render.com/v1'+path,{method:body?'POST':'GET',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('Render HTTP '+r.status+'; no paid fallback');return r.json();}
await mkdir('.local',{recursive:true});await mkdir('evidence',{recursive:true});
const command=process.argv[2]??'status';
if(command==='create'){
 const listed=z.array(z.object({service:serviceSchema})).parse(await request('/services?limit=100'));
 let service=listed.find(row=>row.service.name===name)?.service;
 if(!service){
  const owners=z.array(z.object({owner:z.object({id:z.string()})})).parse(await request('/owners'));if(owners.length!==1)throw Error('Expected one authorized workspace');
  const keys=['MONGODB_URI','FIREBASE_PROJECT_ID','VITE_FIREBASE_API_KEY','VITE_FIREBASE_AUTH_DOMAIN','VITE_FIREBASE_PROJECT_ID','VITE_FIREBASE_APP_ID','CLOUDINARY_CLOUD_NAME','CLOUDINARY_API_KEY','CLOUDINARY_API_SECRET','PUSHER_APP_ID','PUSHER_KEY','PUSHER_SECRET','PUSHER_CLUSTER','VITE_PUSHER_KEY','VITE_PUSHER_CLUSTER','VITE_SENTRY_DSN'];
  const envVars=keys.map(key=>{const value=process.env[key];if(!value)throw Error('Missing setting '+key);return {key,value};});
  const admin=z.object({type:z.literal('service_account'),private_key:z.string(),client_email:z.string()}).passthrough().parse(JSON.parse(await readFile(process.env.GOOGLE_APPLICATION_CREDENTIALS!,'utf8')));
  envVars.push({key:'FIREBASE_SERVICE_ACCOUNT_JSON',value:JSON.stringify(admin)},{key:'NODE_VERSION',value:'24.22.0'},{key:'MONGOMS_DISABLE_POSTINSTALL',value:'1'});
  const result=await request('/services',{type:'web_service',name,ownerId:owners[0]!.owner.id,repo:'https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW',branch:'main',rootDir:'mini_prj',autoDeployTrigger:'off',envVars,serviceDetails:{runtime:'node',plan:'free',region:'singapore',numInstances:1,healthCheckPath:'/api/health',envSpecificDetails:{buildCommand:'npm ci --include=dev && npm run build',startCommand:'npm start'}}});
  const wrapped=z.object({service:serviceSchema}).safeParse(result);service=wrapped.success?wrapped.data.service:serviceSchema.parse(result);
 }
 if(service.serviceDetails.plan!=='free')throw Error('Refusing non-free service');
 await writeFile('.local/render.json',JSON.stringify({id:service.id}));console.log(JSON.stringify({id:service.id,name:service.name,...service.serviceDetails}));
}
const {id}=z.object({id:z.string()}).parse(JSON.parse(await readFile('.local/render.json','utf8')));
const service=serviceSchema.parse(await request('/services/'+id));if(service.name!==name||service.serviceDetails.plan!=='free')throw Error('Refusing service identity or plan mismatch');
if(command==='deploy'){console.log(z.object({id:z.string(),status:z.string()}).parse(await request('/services/'+id+'/deploys',{})));}
else{
 const outbound=z.object({type:z.string(),ips:z.array(z.string())}).parse(await request('/services/'+id+'/outbound-ips'));
 const rows=z.array(z.object({deploy:z.object({id:z.string(),status:z.string(),commit:z.object({id:z.string()}).optional()})})).parse(await request('/services/'+id+'/deploys?limit=1'));
 const report={id,name:service.name,url:service.serviceDetails.url,plan:service.serviceDetails.plan,outbound,latest:rows[0]?.deploy};if(!process.argv.includes('--no-save'))await writeFile('evidence/deploy.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report));
}
