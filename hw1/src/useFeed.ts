import { useEffect, useState } from 'react';
import { postsSchema, postSchema, type CreatePost } from '../shared/contracts';
import { reconcile, type FeedPost } from './feedState';
import { token } from './auth';
import Pusher from 'pusher-js';
import { attachRealtime } from './realtime';
export async function savePost(input: CreatePost, signal?: AbortSignal) {
  const response = await fetch('/api/v2/posts', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await token()}` }, body: JSON.stringify(input), ...(signal ? { signal } : {}) });
  if (!response.ok) throw new Error(response.status === 401 ? 'Sign in again to share.' : 'Could not share your moment. Please try again.');
  return postSchema.parse(await response.json());
}
export function useFeed() {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const key = import.meta.env.VITE_PUSHER_KEY as string | undefined;
    const cluster = import.meta.env.VITE_PUSHER_CLUSTER as string | undefined;
    if (!key || !cluster) return;
    // Defer opening the socket until after StrictMode's immediate cleanup/remount.
    // Cleanup still cancels setup or fully disposes an established subscription.
    let dispose: (() => void) | undefined;
    const start = setTimeout(() => {
      const client = new Pusher(key, { cluster, forceTLS: true });
      dispose = attachRealtime(client, post => setPosts(current => reconcile(current, post)), setLive);
    }, 0);
    return () => { clearTimeout(start); dispose?.(); };
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    void fetch('/api/v2/posts', { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error('Could not load moments. Please try again.');
      return postsSchema.parse(await response.json());
    }).then(data => { if (!controller.signal.aborted) { setPosts(current => current.reduce<FeedPost[]>((all, post) => reconcile(all, post), data)); setLoading(false); } }).catch((failure: unknown) => {
      if (!controller.signal.aborted) { setError(failure instanceof Error ? failure.message : 'Could not load moments.'); setLoading(false); }
    });
    return () => controller.abort();
  }, [revision]);
  return { posts, setPosts, loading, error, live, reload: () => { setLoading(true); setError(''); setRevision(value => value + 1); } };
}
