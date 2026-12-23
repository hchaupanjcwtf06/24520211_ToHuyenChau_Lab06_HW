import { useSession } from './auth';
import { SessionPanel } from './SessionPanel';
import { EvidenceUploadForm, PostStream, StoriesStrip } from './Feed';
import { previewPosts, stories } from './sample';
import { useState } from 'react';
import { UploadStatus, useDirectUpload } from './useDirectUpload';

export function App() {
  const { user, ready } = useSession();
  const upload = useDirectUpload();
  const [uploaded, setUploaded] = useState(false);
  async function share(_text: string, file: File) {
    setUploaded(false);
    try { await upload.upload(file); setUploaded(true); } catch { /* UploadStatus reports the failure. */ }
    return false;
  }
  return <><a className="skip-link" href="#main">Skip to feed</a>
    <header className="site-header"><a className="brand" href="#main"><span className="brand-mark">c<span>g</span></span><span>common<span className="brand-light">ground</span><small>A LITTLE CLOSER, EVERY DAY.</small></span></a><span className="header-note">A home for everyday stories.</span><span className="edition">COMMUNITY JOURNAL <span>№ 001</span></span></header>
    <div className="page-layout"><aside className="sidebar"><p className="eyebrow">YOUR SPACE</p><nav aria-label="Main"><a className="nav-active" href="#main" aria-current="page"><span aria-hidden="true">▦</span> Community feed <span aria-hidden="true">↗</span></a><a href="#stories-title"><span aria-hidden="true">◉</span> Stories</a><a href="#share-title"><span aria-hidden="true">⊕</span> Share a moment</a></nav><div className="sidebar-note"><span className="line-leaf" aria-hidden="true">✳</span><h3>Good things grow<br/>when we share.</h3><p>A space for small discoveries,<br/>kind connections, and the<br/>stories in between.</p></div><p className="sidebar-foot">MADE FOR THE EVERYDAY.<br/>© 2026 Common Ground</p></aside>
    <main id="main" tabIndex={-1}><div className="intro"><p className="eyebrow">THE COMMUNITY EDIT</p><h1>Life, a little <em>closer.</em></h1><p>Small moments. Shared stories. Your corner of the world.</p></div><StoriesStrip stories={stories}/><EvidenceUploadForm signedIn={Boolean(user)} busy={upload.busy} onPublish={share}><UploadStatus {...upload}/>{uploaded && <p role="status">Photo uploaded and ready.</p>}</EvidenceUploadForm><PostStream posts={previewPosts}/></main>
    <aside className="right-rail"><section className="welcome"><p className="eyebrow">WELCOME TO YOUR CORNER</p><h2>Come as you are.<br/>Stay for the stories.</h2><p>Sign in to add your voice to the community.</p><SessionPanel user={user} ready={ready}/></section><section className="community-note"><span className="eyebrow">A GENTLE REMINDER</span><h3>Keep it kind.<br/>Keep it curious.</h3><p>Share your own moments. Respect others’ privacy. Make a little room for a different perspective.</p><span className="note-flower" aria-hidden="true">✳</span></section><p className="rail-footer">EVERYDAY STORIES, SHARED TOGETHER.</p></aside></div>
  </>;
}
