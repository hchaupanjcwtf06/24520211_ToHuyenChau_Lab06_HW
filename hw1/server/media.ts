import { createHash, randomUUID } from 'node:crypto';
import { v2 as cloudinary } from 'cloudinary';
import { z } from 'zod';
import { signResponseSchema, type SignResponse } from '../shared/contracts';
import { HttpError } from './errors';
cloudinary.config({ signature_algorithm: 'sha256' });

const cloudConfigSchema = z.object({
  CLOUDINARY_CLOUD_NAME: z.string().regex(/^[a-z0-9_-]+$/),
  CLOUDINARY_API_KEY: z.string().min(1),
  CLOUDINARY_API_SECRET: z.string().min(1)
});
export function cloudConfig() {
  const parsed = cloudConfigSchema.safeParse(process.env);
  if (!parsed.success) throw new HttpError(503, 'Image service is not configured');
  return parsed.data;
}
export function authorFolder(uid: string) { return `hw1/${createHash('sha256').update(uid).digest('hex')}`; }
export function createSignature(uid: string): SignResponse {
  const env = cloudConfig();
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { timestamp, folder: authorFolder(uid), public_id: randomUUID(), overwrite: 'false' as const, allowed_formats: 'jpg,png,webp' as const };
  // Only server-selected fields are signed. Cloudinary's timestamp validity is one hour.
  const signature = cloudinary.utils.api_sign_request(params, env.CLOUDINARY_API_SECRET);
  return signResponseSchema.parse({
    uploadUrl: `https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/image/upload`,
    cloudName: env.CLOUDINARY_CLOUD_NAME, apiKey: env.CLOUDINARY_API_KEY,
    signature, ttlSeconds: 3600, expiresAt: timestamp + 3600, params
  });
}
