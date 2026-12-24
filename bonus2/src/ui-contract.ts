import {z} from 'zod';
export const publicConfigSchema=z.object({firebase:z.object({apiKey:z.string().min(1),authDomain:z.string().min(1),projectId:z.string().min(1),appId:z.string().min(1)}),pusher:z.object({key:z.string().min(1),cluster:z.string().min(1),channel:z.string().regex(/^private-bonus02-[a-z0-9-]{1,100}$/)})});
export type PublicConfig=z.infer<typeof publicConfigSchema>;
export const actorSchema=z.object({userId:z.uuid(),uid:z.string(),displayName:z.string(),roles:z.array(z.enum(['READER','AUTHOR','MODERATOR']))});
export type SessionActor=z.infer<typeof actorSchema>;
export const roleListSchema=z.array(z.object({name:z.string(),members:z.number().int()}));
export const auditListSchema=z.array(z.object({id:z.uuid(),requestId:z.uuid(),targetId:z.uuid(),actorId:z.uuid(),action:z.enum(['hide','restore']),reason:z.string(),revision:z.number().int(),actionTimestamp:z.iso.datetime()}));
