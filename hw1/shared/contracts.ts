import { z } from 'zod';

export const MAX_BYTES = 5 * 1024 * 1024;
export const mediaMime = z.enum(['image/jpeg', 'image/png', 'image/webp']);
export const signRequestSchema = z.strictObject({
  mimeType: mediaMime,
  size: z.number().int().positive().max(MAX_BYTES)
});
export const httpsUrl = z.url().refine(value => {
  const url = new URL(value);
  return url.protocol === 'https:' && !url.username && !url.password && !url.hash;
}, 'An HTTPS URL without credentials or fragment is required');
export const createPostSchema = z.strictObject({
  text: z.string().trim().min(1).max(2000),
  mediaUrl: httpsUrl,
  clientMutationId: z.uuid()
});
export const postSchema = createPostSchema.extend({
  _id: z.string().regex(/^[a-f0-9]{24}$/),
  authorUid: z.string().min(1).max(128),
  authorName: z.string().min(1).max(80),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime()
});
export const postsSchema = z.array(postSchema);
export const storySchema = z.strictObject({
  _id: z.string().min(1),
  authorName: z.string().min(1).max(80),
  title: z.string().min(1).max(100),
  mediaUrl: httpsUrl
});
export const storiesSchema = z.array(storySchema);
export type Post = z.infer<typeof postSchema>;
export type CreatePost = z.infer<typeof createPostSchema>;
export type Story = z.infer<typeof storySchema>;
export type SignRequest = z.infer<typeof signRequestSchema>;
export const signResponseSchema = z.strictObject({
  uploadUrl: z.url().regex(/^https:\/\/api\.cloudinary\.com\/v1_1\/[a-z0-9_-]+\/image\/upload$/),
  cloudName: z.string().regex(/^[a-z0-9_-]+$/),
  apiKey: z.string().min(1),
  signature: z.string().regex(/^[a-f0-9]{64}$/),
  expiresAt: z.number().int().positive(),
  ttlSeconds: z.literal(3600),
  params: z.strictObject({
    timestamp: z.number().int().positive(),
    folder: z.string().regex(/^hw1\/[a-f0-9]{64}$/),
    public_id: z.uuid(),
    overwrite: z.literal('false'),
    allowed_formats: z.literal('jpg,png,webp')
  })
});
export type SignResponse = z.infer<typeof signResponseSchema>;
