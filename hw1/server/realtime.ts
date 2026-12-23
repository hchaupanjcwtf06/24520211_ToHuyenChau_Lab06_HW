import Pusher from 'pusher';
import { z } from 'zod';
import { postSchema, type Post } from '../shared/contracts';
export type PostPublisher = (post: Post) => Promise<void>;
let client: Pusher | undefined;
export const publishPost: PostPublisher = async post => {
  const config = z.object({ PUSHER_APP_ID: z.string().min(1), PUSHER_KEY: z.string().min(1), PUSHER_SECRET: z.string().min(1), PUSHER_CLUSTER: z.string().regex(/^[a-z0-9]+$/) }).parse(process.env);
  client ??= new Pusher({ appId: config.PUSHER_APP_ID, key: config.PUSHER_KEY, secret: config.PUSHER_SECRET, cluster: config.PUSHER_CLUSTER, useTLS: true, timeout: 5000 });
  await client.trigger('hw1-feed', 'post:created', postSchema.parse(post));
};
