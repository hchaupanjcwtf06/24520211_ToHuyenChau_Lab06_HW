import { useSession } from './auth';
import { SessionPanel } from './SessionPanel';
import { EvidenceUploadForm, PostStream, StoriesStrip } from './Feed';
import { stories } from './sample';
import { useState } from 'react';
import { UploadStatus, useDirectUpload } from './useDirectUpload';
import { savePost, useFeed } from './useFeed';

export function App() {
  const { user, ready } = useSession();
  const upload = useDirectUpload();
  const feed = useFeed();
  const [sharing, setSharing] = useState(false);
  const [shareError, setShareError] = useState('');
  const [uploaded, setUploaded] = useState(false);
  async function share(text: string, file: File) {
    setUploaded(false); setShareError(''); setSharing(true);
    try { const mediaUrl = await upload.upload(file); const post = await savePost({ text, mediaUrl, clientMutationId: crypto.randomUUID() }); feed.setPosts(current => [post, ...current.filter(item => item._id !== post._id)]); setUploaded(true); return true; }
    catch (error: unknown) { setShareError(error instanceof Error ? error.message : 'Could not share your moment.'); return false; }
    finally { setSharing(false); }
  }
  return <><a className="skip-link" href="#main">Skip to feed</a>
    <header className="site-header"><a className="brand" href="#main"><span className="brand-mark">c<span>g</span></span><span>common<span className="brand-light">ground</span><small>A LITTLE CLOSER, EVERY DAY.</small></span></a><span className="header-note">A home for everyday stories.</span><span className="edition">COMMUNITY JOURNAL <span>№ 001</span></span></header>
    <div className="page-layout"><aside className="sidebar"><p className="eyebrow">YOUR SPACE</p><nav aria-label="Main"><a className="nav-active" href="#main" aria-current="page"><span aria-hidden="true">▦</span> Community feed <span aria-hidden="true">↗</span></a><a href="#stories-title"><span aria-hidden="true">◉</span> Stories</a><a href="#share-title"><span aria-hidden="true">⊕</span> Share a moment</a></nav><div className="sidebar-note"><span className="line-leaf" aria-hidden="true">✳</span><h3>Good things grow<br/>when we share.</h3><p>A space for small discoveries,<br/>kind connections, and the<br/>stories in between.</p></div><p className="sidebar-foot">MADE FOR THE EVERYDAY.<br/>© 2026 Common Ground</p></aside>
    <main id="main" tabIndex={-1}><div className="intro"><p className="eyebrow">THE COMMUNITY EDIT</p><h1>Life, a little <em>closer.</em></h1><p>Small moments. Shared stories. Your corner of the world.</p></div><StoriesStrip stories={stories}/><EvidenceUploadForm signedIn={Boolean(user)} busy={sharing} onPublish={share}><UploadStatus {...upload}/>{shareError && !upload.error && <p role="alert">{shareError}</p>}{uploaded && <p role="status">Your moment is shared.</p>}</EvidenceUploadForm>{feed.error && <div role="alert">{feed.error} <button type="button" onClick={feed.reload}>Try loading again</button></div>}<PostStream posts={feed.posts} loading={feed.loading}/></main>
    <aside className="right-rail"><section className="welcome"><p className="eyebrow">WELCOME TO YOUR CORNER</p><h2>Come as you are.<br/>Stay for the stories.</h2><p>Sign in to add your voice to the community.</p><SessionPanel user={user} ready={ready}/></section><section className="community-note"><span className="eyebrow">A GENTLE REMINDER</span><h3>Keep it kind.<br/>Keep it curious.</h3><p>Share your own moments. Respect others’ privacy. Make a little room for a different perspective.</p><span className="note-flower" aria-hidden="true">✳</span></section><p className="rail-footer">EVERYDAY STORIES, SHARED TOGETHER.</p></aside></div>
  </>;
}
