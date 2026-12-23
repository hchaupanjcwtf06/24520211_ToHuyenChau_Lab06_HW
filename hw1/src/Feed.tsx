import { useRef, useState, type FormEvent } from 'react';
import type { Post, Story } from '../shared/contracts';

export function StoriesStrip({ stories }: { stories: Story[] }) {
  const [selected, setSelected] = useState<Story | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  return <section aria-labelledby="stories-title" className="stories-section">
    <div className="section-heading"><h2 id="stories-title">Little moments</h2><span>STORIES FROM THE COMMUNITY</span></div>
    <div className="stories-strip">{stories.map(story => <button key={story._id} className="story" type="button" aria-label={`Open story: ${story.title}`} onClick={() => { setSelected(story); dialog.current?.showModal(); }}>
      <img src={story.mediaUrl} alt="" loading="lazy"/><span className="story-shade"/><span className="story-avatar">{story.authorName.slice(0, 1)}</span><span className="story-copy"><strong>{story.title}</strong><small>{story.authorName}</small></span>
    </button>)}</div>
    <dialog ref={dialog} aria-labelledby="story-title"><button className="dialog-close" type="button" aria-label="Close story" onClick={() => dialog.current?.close()}>×</button>{selected && <><h2 id="story-title">{selected.title}</h2><p>{selected.authorName}</p><img src={selected.mediaUrl} alt={selected.title}/></>}</dialog>
  </section>;
}

export type DisplayPost = Post & { pending?: boolean };
export function EvidencePostCard({ post }: { post: DisplayPost }) {
  return <article className={`post-card${post.pending ? ' pending' : ''}`} aria-label={`Post by ${post.authorName}`}>
    <header className="post-header"><span className="avatar">{post.authorName.slice(0, 1)}</span><div><strong>{post.authorName}</strong><p><time dateTime={post.createdAt}>{new Date(post.createdAt).toLocaleString('en-GB', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</time> · Community</p></div><span className="post-tag">A MOMENT SHARED</span></header>
    <p className="post-text">{post.text}</p><img className="post-image" src={post.mediaUrl} alt={post.text.slice(0, 150)} loading="lazy"/>
    <footer className="post-footer"><span className="tiny-dot"/><span role="status">{post.pending ? 'Sharing your moment…' : 'Shared with the community'}</span><span aria-hidden="true">↗</span></footer>
  </article>;
}
export function PostStream({ posts, loading = false }: { posts: DisplayPost[]; loading?: boolean }) {
  return <section aria-labelledby="feed-title"><div className="section-heading feed-heading"><h2 id="feed-title">Your community</h2><span>NEWEST FIRST ↓</span></div>
    {loading && <p role="status">Loading moments…</p>}
    {!loading && !posts.length && <div className="empty-state"><h3>A fresh page, a shared beginning.</h3><p>Be the first to share a little moment today.</p></div>}
    <div className="post-stream">{posts.map(post => <EvidencePostCard key={post._id} post={post}/>)}</div>
  </section>;
}
export function EvidenceUploadForm({ signedIn, busy = false, onPublish, children }: { signedIn: boolean; busy?: boolean; onPublish?: (text: string, file: File) => Promise<boolean>; children?: React.ReactNode }) {
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [validation, setValidation] = useState('');
  const locked = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!file || !text.trim() || !onPublish || locked.current) return;
    locked.current = true;
    try { if (await onPublish(text.trim(), file)) { setText(''); setFile(null); form.current?.reset(); } }
    finally { locked.current = false; }
  }
  return <section className="composer" aria-labelledby="share-title"><div className="composer-title"><span className="avatar pale">+</span><div><h2 id="share-title">What caught your eye today?</h2><p>A small moment can start a conversation.</p></div></div>
    <form ref={form} onSubmit={submit}>
      <label className="sr-only" htmlFor="caption">Your moment</label><textarea id="caption" name="caption" value={text} onChange={event => setText(event.target.value)} placeholder="Tell the story behind your photo…" maxLength={2000} required disabled={!signedIn || busy}/>
      <div className="composer-actions"><label className="file-label" htmlFor="photo">▧ &nbsp; Add a photo<input id="photo" type="file" accept="image/jpeg,image/png,image/webp" disabled={!signedIn || busy} onChange={event => { const selected = event.target.files?.[0] ?? null; const valid = !selected || (['image/jpeg', 'image/png', 'image/webp'].includes(selected.type) && selected.size > 0 && selected.size <= 5 * 1024 * 1024); setFile(valid ? selected : null); setValidation(valid ? '' : 'Choose a JPEG, PNG or WebP image up to 5 MB.'); }}/></label>
      <button className="primary" disabled={!signedIn || busy || !file || !text.trim() || !onPublish}>{busy ? 'Sharing…' : 'Share moment'} <span aria-hidden="true">↗</span></button></div>
      <p className="file-hint">{signedIn ? (file?.name ?? 'JPEG, PNG or WebP · up to 5 MB') : 'Sign in to share a moment.'}</p>
      {validation && <p role="alert">{validation}</p>}{children}
    </form>
  </section>;
}
