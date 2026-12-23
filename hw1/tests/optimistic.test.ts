import { expect, test } from 'vitest';
import { reconcile, rollback } from '../src/feedState';
import { previewPosts } from '../src/sample';
const canonical = previewPosts[0];
if (!canonical) throw new Error('Missing explicit fixture');
const pending = { ...canonical, _id: 'pending:fixture', pending: true };
test('canonical response replaces pending once, including event-before-response race', () => {
  const state = reconcile(reconcile([], pending), canonical);
  expect(state).toEqual([canonical]);
  expect(reconcile(state, canonical)).toEqual([canonical]);
  expect(reconcile(state, pending)).toEqual([canonical]);
});
test('failure rollback removes only pending and preserves confirmed event', () => {
  expect(rollback([pending], pending.clientMutationId, pending.authorUid)).toEqual([]);
  expect(rollback([canonical], pending.clientMutationId, pending.authorUid)).toEqual([canonical]);
  expect(rollback([pending], pending.clientMutationId, 'other')).toEqual([pending]);
});
