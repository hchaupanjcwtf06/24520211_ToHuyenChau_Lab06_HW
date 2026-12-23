import { z } from 'zod';
import { v2 as cloudinary } from 'cloudinary';
import type { Types } from 'mongoose';
import { PostModel, type StoredPost } from './model';
import { postSchema, MAX_BYTES, type CreatePost, type Post } from '../shared/contracts';
import type { Identity } from './auth';
import { authorFolder, cloudConfig } from './media';
import { HttpError } from './errors';

export interface PostRepository {
  list(): Promise<Post[]>;
  insert(input: CreatePost, identity: Identity): Promise<{ post: Post; inserted: boolean }>;
}
function serialize(doc: StoredPost & { _id: Types.ObjectId }) {
  return postSchema.parse({ text: doc.text, mediaUrl: doc.mediaUrl, clientMutationId: doc.clientMutationId, authorUid: doc.authorUid, authorName: doc.authorName, _id: doc._id.toString(), createdAt: doc.createdAt.toISOString(), updatedAt: doc.updatedAt.toISOString() });
}
export const mongoPosts: PostRepository = {
  async list() { return (await PostModel.find().sort({ createdAt: -1, _id: -1 }).limit(100)).map(serialize); },
  async insert(input, identity) {
    const query = { authorUid: identity.uid, clientMutationId: input.clientMutationId };
    const existing = await PostModel.findOne(query);
    if (existing) return { post: serialize(existing), inserted: false };
    try {
      const created = await PostModel.create({ ...input, authorUid: identity.uid, authorName: identity.name });
      return { post: serialize(created), inserted: true };
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
        const winner = await PostModel.findOne(query);
        if (winner) return { post: serialize(winner), inserted: false };
      }
      throw error;
    }
  }
};
export type MediaValidator = (url: string, uid: string) => Promise<void>;
export const verifyMedia: MediaValidator = async (url, uid) => {
  const env = cloudConfig();
  const parsed = new URL(url);
  const prefix = `/${env.CLOUDINARY_CLOUD_NAME}/image/upload/`;
  if (parsed.origin !== 'https://res.cloudinary.com' || parsed.username || parsed.password || parsed.search || parsed.hash || !parsed.pathname.startsWith(prefix)) throw new HttpError(400, 'Use a photo uploaded by this account');
  const tail = parsed.pathname.slice(prefix.length);
  const match = /^v[0-9]+\/(hw1\/[a-f0-9]{64}\/[a-f0-9-]{36})\.(jpg|png|webp)$/.exec(tail);
  const id = match?.[1];
  if (!id || !id.startsWith(`${authorFolder(uid)}/`)) throw new HttpError(400, 'Use a photo uploaded by this account');
  let resource: unknown;
  try { resource = await cloudinary.api.resource(id, { resource_type: 'image', type: 'upload', cloud_name: env.CLOUDINARY_CLOUD_NAME, api_key: env.CLOUDINARY_API_KEY, api_secret: env.CLOUDINARY_API_SECRET }); }
  catch { throw new HttpError(400, 'Uploaded photo could not be verified'); }
  const metadata = z.object({ bytes: z.number().int().positive().max(MAX_BYTES), format: z.enum(['jpg', 'png', 'webp']), resource_type: z.literal('image'), secure_url: z.url(), public_id: z.literal(id) }).safeParse(resource);
  if (!metadata.success || metadata.data.secure_url !== url) throw new HttpError(400, 'Uploaded photo exceeds policy or URL does not match');
};
