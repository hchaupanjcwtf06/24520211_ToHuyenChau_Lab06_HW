import { useEffect, useState } from 'react';
import { postsSchema, postSchema, type CreatePost, type Post } from '../shared/contracts';
import { token } from './auth';
export async function savePost(input: CreatePost, signal?: AbortSignal) {
  const response = await fetch('/api/v2/posts', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await token()}` }, body: JSON.stringify(input), ...(signal ? { signal } : {}) });
  if (!response.ok) throw new Error(response.status === 401 ? 'Sign in again to share.' : 'Could not share your moment. Please try again.');
  return postSchema.parse(await response.json());
}
export function useFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    void fetch('/api/v2/posts', { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error('Could not load moments. Please try again.');
      return postsSchema.parse(await response.json());
    }).then(data => { if (!controller.signal.aborted) { setPosts(data); setLoading(false); } }).catch((failure: unknown) => {
      if (!controller.signal.aborted) { setError(failure instanceof Error ? failure.message : 'Could not load moments.'); setLoading(false); }
    });
    return () => controller.abort();
  }, [revision]);
  return { posts, setPosts, loading, error, reload: () => { setLoading(true); setError(''); setRevision(value => value + 1); } };
}
