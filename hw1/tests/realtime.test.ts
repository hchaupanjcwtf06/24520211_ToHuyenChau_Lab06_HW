import { expect, test, vi } from 'vitest';
import { attachRealtime, type EventBindings } from '../src/realtime';
import { previewPosts } from '../src/sample';
test('validates deltas and removes every bound listener on teardown', () => {
  const events = new Map<string, (data: unknown) => void>();
  const bindings: EventBindings = { bind: (event, handler) => events.set(event, handler), unbind: (event, handler) => { expect(events.get(event)).toBe(handler); events.delete(event); } };
  const client = { subscribe: vi.fn(() => bindings), unsubscribe: vi.fn(), disconnect: vi.fn(), connection: bindings };
  const receive = vi.fn(); const status = vi.fn();
  const stop = attachRealtime(client, receive, status);
  events.get('post:created')?.({ text: 'invalid' }); expect(receive).not.toHaveBeenCalled();
  events.get('post:created')?.(previewPosts[0]); expect(receive).toHaveBeenCalledTimes(1);
  events.get('pusher:subscription_succeeded')?.({}); expect(status).toHaveBeenCalledWith(true);
  stop(); expect(events.size).toBe(0);
  expect(client.unsubscribe).toHaveBeenCalledWith('hw1-feed'); expect(client.disconnect).toHaveBeenCalledTimes(1);
});
