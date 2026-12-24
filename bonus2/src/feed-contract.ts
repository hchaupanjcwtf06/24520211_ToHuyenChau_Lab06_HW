import {z} from 'zod';
export const feedHintSchema=z.object({id:z.uuid(),clientRequestId:z.uuid(),kind:z.enum(['Post','Reel','Streak']),status:z.enum(['visible','hidden']),revision:z.number().int().nonnegative(),createdAt:z.iso.datetime()}).strict();
export type FeedHint=z.infer<typeof feedHintSchema>;
export const feedChannel='private-bonus02-feed';
