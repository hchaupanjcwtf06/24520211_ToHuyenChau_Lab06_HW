import { postSchema, type Post } from '../shared/contracts';
export interface EventBindings {
  bind(event: string, callback: (data: unknown) => void): unknown;
  unbind(event: string, callback: (data: unknown) => void): unknown;
}
export interface FeedConnection {
  subscribe(channel: string): EventBindings;
  unsubscribe(channel: string): unknown;
  disconnect(): unknown;
  connection: EventBindings;
}
export function attachRealtime(client: FeedConnection, receive: (post: Post) => void, status: (live: boolean) => void) {
  const channel = client.subscribe('hw1-feed');
  const delta = (data: unknown) => { const parsed = postSchema.safeParse(data); if (parsed.success) receive(parsed.data); };
  const online = () => status(true);
  const offline = () => status(false);
  channel.bind('post:created', delta);
  channel.bind('pusher:subscription_succeeded', online);
  channel.bind('pusher:subscription_error', offline);
  client.connection.bind('disconnected', offline);
  client.connection.bind('unavailable', offline);
  client.connection.bind('connecting', offline);
  client.connection.bind('error', offline);
  return () => {
    channel.unbind('post:created', delta);
    channel.unbind('pusher:subscription_succeeded', online);
    channel.unbind('pusher:subscription_error', offline);
    client.connection.unbind('disconnected', offline);
    client.connection.unbind('unavailable', offline);
    client.connection.unbind('connecting', offline);
    client.connection.unbind('error', offline);
    client.unsubscribe('hw1-feed'); client.disconnect();
  };
}
