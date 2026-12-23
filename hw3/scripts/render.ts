import {config} from 'dotenv';import {mkdir,readFile,writeFile} from 'node:fs/promises';import {z} from 'zod';
config({quiet:true});const key=process.env.RENDER_API_KEY;if(!key)throw new Error('Blocked: add RENDER_API_KEY to local hw3/.env');
async function api(path:string,body?:unknown):Promise<unknown>{const response=await fetch('https://api.render.com/v1'+path,{method:body?'POST':'GET',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error(`Render API HTTP ${response.status}; no paid fallback permitted`);return response.json();}
const serviceSchema=z.object({id:z.string(),name:z.string(),serviceDetails:z.object({url:z.string().optional(),plan:z.string().optional()}).passthrough()}).passthrough();
const name='hw03-man-dan-24520211';const command=process.argv[2]??'status';await mkdir('.local',{recursive:true});await mkdir('evidence',{recursive:true});
try{
 if(command==='create'){
  const owners=z.array(z.object({owner:z.object({id:z.string()})})).parse(await api('/owners'));if(owners.length!==1)throw new Error('Blocked: choose RENDER_OWNER_ID for multiple workspaces');
  const all=z.array(z.object({service:serviceSchema})).parse(await api('/services?limit=100'));let service=all.find(x=>x.service.name===name)?.service;
  if(!service){const response=await api('/services',{type:'web_service',name,ownerId:owners[0]!.owner.id,repo:'https://github.com/hchaupanjcwtf06/24520211_ToHuyenChau_Lab06_HW',branch:'main',rootDir:'hw3',autoDeployTrigger:'off',envVars:[{key:'VITE_SENTRY_DSN',value:process.env.VITE_SENTRY_DSN??''},{key:'NODE_VERSION',value:process.versions.node}],serviceDetails:{runtime:'node',plan:'free',region:'singapore',numInstances:1,healthCheckPath:'/api/health',envSpecificDetails:{buildCommand:'npm ci && npm run build',startCommand:'npm start'}}});const wrapper=z.object({service:serviceSchema}).safeParse(response);service=wrapper.success?wrapper.data.service:serviceSchema.parse(response);}
  if(service.serviceDetails.plan!=='free')throw new Error('Existing service is not free; refusing mutation');await writeFile('.local/render.json',JSON.stringify({id:service.id}));console.log(JSON.stringify({id:service.id,url:service.serviceDetails.url,plan:service.serviceDetails.plan}));
 }else{
  const {id}=z.object({id:z.string()}).parse(JSON.parse(await readFile('.local/render.json','utf8')));const service=serviceSchema.parse(await api('/services/'+id));
  if(service.serviceDetails.plan!=='free')throw new Error('Service is not free');
  if(command==='deploy'){const result=await api(`/services/${id}/deploys`,{});const deploy=z.object({id:z.string(),status:z.string()}).parse(result);console.log(JSON.stringify(deploy));}
  else{const deployments=z.array(z.object({deploy:z.object({id:z.string(),status:z.string(),commit:z.object({id:z.string()}).optional()})})).parse(await api(`/services/${id}/deploys?limit=1`));const report={serviceId:id,url:service.serviceDetails.url,plan:service.serviceDetails.plan,latest:deployments[0]?.deploy};if(!process.argv.includes('--no-save'))await writeFile('evidence/deploy.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));}
 }
}catch(error){console.error(error instanceof Error?error.message:'Render unavailable');process.exitCode=1;}
