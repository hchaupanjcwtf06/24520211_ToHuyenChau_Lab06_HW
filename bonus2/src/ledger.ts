import {z} from 'zod';
import type {PrismaClient} from './generated/prisma/client.js';
export const moderationSchema=z.object({requestId:z.uuid(),targetId:z.uuid(),action:z.enum(['hide','restore']),reason:z.string().trim().min(3).max(200)}).strict();
export async function appendAudit(db:PrismaClient,actorId:string,input:z.infer<typeof moderationSchema>){
 const command=moderationSchema.parse(input);
 return db.$transaction(tx=>tx.moderationAudit.create({data:{...command,actorId}}));
}
