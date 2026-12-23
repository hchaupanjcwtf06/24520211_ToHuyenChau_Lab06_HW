import type { Post } from '../shared/contracts';
export type FeedPost = Post & { pending?: boolean };
export function reconcile(posts: FeedPost[], incoming: FeedPost): FeedPost[] {
  const canonical = posts.find(post => !post.pending && post.clientMutationId === incoming.clientMutationId && post.authorUid === incoming.authorUid);
  if (incoming.pending && canonical) return posts;
  return [incoming, ...posts.filter(post => post._id !== incoming._id && !(post.clientMutationId === incoming.clientMutationId && post.authorUid === incoming.authorUid))]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b._id.localeCompare(a._id));
}
export function rollback(posts: FeedPost[], mutationId: string, uid: string) {
  return posts.filter(post => !(post.pending && post.clientMutationId === mutationId && post.authorUid === uid));
}
