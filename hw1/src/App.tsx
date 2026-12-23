import { useSession } from './auth';
import { SessionPanel } from './SessionPanel';
import { EvidenceUploadForm, PostStream, StoriesStrip } from './Feed';
import { stories } from './sample';
import { useRef, useState } from 'react';
import { UploadStatus, useDirectUpload } from './useDirectUpload';
import { savePost, useFeed } from './useFeed';
import { reconcile, rollback } from './feedState';

export function App() {
  const { user, ready } = useSession();
  const upload = useDirectUpload();
  const feed = useFeed();
  const [sharing, setSharing] = useState(false);
  const [shareError, setShareError] = useState('');
  const [uploaded, setUploaded] = useState(false);
  const attempt = useRef<{ text: string; file: File; uid: string; mediaUrl: string; clientMutationId: string } | null>(null);
  async function share(text: string, file: File) {
    if (!user) return false;
    setUploaded(false); setShareError(''); setSharing(true);
    let mutationId: string | undefined;
    try {
      let current = attempt.current;
      if (!current || current.file !== file || current.text !== text || current.uid !== user.uid) {
        current = { text, file, uid: user.uid, mediaUrl: await upload.upload(file), clientMutationId: crypto.randomUUID() };
        attempt.current = current;
      }
      mutationId = current.clientMutationId;
      const createdAt = new Date().toISOString();
      const pending = { _id: `pending:${mutationId}`, text, mediaUrl: current.mediaUrl, clientMutationId: mutationId, authorUid: user.uid, authorName: user.displayName ?? 'Community member', createdAt, updatedAt: createdAt, pending: true };
      feed.setPosts(posts => reconcile(posts, pending));
      const post = await savePost({ text, mediaUrl: current.mediaUrl, clientMutationId: mutationId });
      feed.setPosts(posts => reconcile(posts, post)); setUploaded(true); attempt.current = null; return true;
    }
    catch (error: unknown) { if (mutationId) { const failedId = mutationId; feed.setPosts(posts => rollback(posts, failedId, user.uid)); } setShareError(error instanceof Error ? error.message : 'Could not share your moment.'); return false; }
    finally { setSharing(false); }
  }
  return <><a className="skip-link" href="#main">Skip to feed</a>
    <header className="site-header"><a className="brand" href="#main"><span className="brand-mark">c<span>g</span></span><span>common<span className="brand-light">ground</span><small>A LITTLE CLOSER, EVERY DAY.</small></span></a><span className="header-note">A home for everyday stories.</span><span className="edition">COMMUNITY JOURNAL <span>№ 001</span></span></header>
    <div className="page-layout"><aside className="sidebar"><p className="eyebrow">YOUR SPACE</p><nav aria-label="Main"><a className="nav-active" href="#main" aria-current="page"><span aria-hidden="true">▦</span> Community feed <span aria-hidden="true">↗</span></a><a href="#stories-title"><span aria-hidden="true">◉</span> Stories</a><a href="#share-title"><span aria-hidden="true">⊕</span> Share a moment</a></nav><div className="sidebar-note"><span className="line-leaf" aria-hidden="true">✳</span><h3>Good things grow<br/>when we share.</h3><p>A space for small discoveries,<br/>kind connections, and the<br/>stories in between.</p></div><p className="sidebar-foot">MADE FOR THE EVERYDAY.<br/>© 2026 Common Ground</p></aside>
    <main id="main" tabIndex={-1}><div className="intro"><p className="eyebrow">THE COMMUNITY EDIT</p><h1>Life, a little <em>closer.</em></h1><p>Small moments. Shared stories. Your corner of the world.</p></div><StoriesStrip stories={stories}/><EvidenceUploadForm signedIn={Boolean(user)} busy={sharing} onPublish={share}><UploadStatus {...upload}/>{shareError && !upload.error && <p role="alert">{shareError}</p>}{uploaded && <p role="status">Your moment is shared.</p>}</EvidenceUploadForm>{feed.error && <div role="alert">{feed.error} <button type="button" onClick={feed.reload}>Try loading again</button></div>}<p className="live-state" role="status">{feed.live ? '● Live updates on' : '○ Live updates connecting · reload for the latest'}</p><PostStream posts={feed.posts} loading={feed.loading}/></main>
    <aside className="right-rail"><section className="welcome"><p className="eyebrow">WELCOME TO YOUR CORNER</p><h2>Come as you are.<br/>Stay for the stories.</h2><p>Sign in to add your voice to the community.</p><SessionPanel user={user} ready={ready}/></section><section className="community-note"><span className="eyebrow">A GENTLE REMINDER</span><h3>Keep it kind.<br/>Keep it curious.</h3><p>Share your own moments. Respect others’ privacy. Make a little room for a different perspective.</p><span className="note-flower" aria-hidden="true">✳</span></section><p className="rail-footer">EVERYDAY STORIES, SHARED TOGETHER.</p></aside></div>
  </>;
}
