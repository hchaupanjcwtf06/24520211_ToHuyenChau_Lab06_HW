import {z} from 'zod';
export const newPost=z.strictObject({clientRequestId:z.uuid(),text:z.string().trim().min(1).max(500)});
export const postRecord=newPost.extend({_id:z.string().regex(/^[a-f0-9]{24}$/),createdAt:z.iso.datetime()});
export const feedRecord=z.array(postRecord).max(100);
export type PostInput=z.infer<typeof newPost>;export type PostRecord=z.infer<typeof postRecord>;
