import { describe, expect, test } from 'vitest';
import { createPostSchema, postSchema, signRequestSchema, storySchema, MAX_BYTES } from '../shared/contracts';
import { PostModel } from '../server/model';

describe('strict contracts', () => {
  test.each([0, -1, 1.5, MAX_BYTES + 1, '200'])('rejects invalid media size %s', size => {
    expect(signRequestSchema.safeParse({ mimeType: 'image/png', size }).success).toBe(false);
  });
  test('accepts limit and rejects MIME / extra identity', () => {
    expect(signRequestSchema.safeParse({ mimeType: 'image/webp', size: MAX_BYTES }).success).toBe(true);
    expect(signRequestSchema.safeParse({ mimeType: 'image/svg+xml', size: 1 }).success).toBe(false);
    expect(createPostSchema.safeParse({ text: 'Walk in the park', mediaUrl: 'https://example.org/a.png', clientMutationId: crypto.randomUUID(), authorUid: 'spoofed' }).success).toBe(false);
  });
  test('rejects malformed post/story responses and unsafe URLs', () => {
    expect(postSchema.safeParse({ _id: 'bad' }).success).toBe(false);
    expect(storySchema.safeParse({ _id: 's', title: 'Park', authorName: 'Demo', mediaUrl: 'javascript:alert(1)' }).success).toBe(false);
    expect(createPostSchema.safeParse({ text: ' ', mediaUrl: 'http://example.org/a', clientMutationId: crypto.randomUUID() }).success).toBe(false);
  });
  test('Mongo model has newest, author and idempotency indexes', () => {
    const indexes = PostModel.schema.indexes();
    expect(indexes).toContainEqual([{ createdAt: -1 }, { background: true }]);
    expect(indexes.some(([keys]) => keys.authorUid === 1)).toBe(true);
    expect(indexes.some(([keys, options]) => keys.clientMutationId === 1 && options.unique === true)).toBe(true);
  });
});
