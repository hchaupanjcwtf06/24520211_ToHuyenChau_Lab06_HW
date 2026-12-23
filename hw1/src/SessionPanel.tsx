import { useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import { login, logout } from './auth';

export function SessionPanel({ user, ready }: { user: User | null; ready: boolean }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setBusy(true); setError('');
    try { await login(String(data.get('email')), String(data.get('password'))); }
    catch { setError('Could not sign in. Check your email and password.'); }
    finally { setBusy(false); }
  }
  if (!ready) return <p role="status">Checking sign-in…</p>;
  if (user) return <div className="session"><span>{user.displayName ?? user.email ?? 'Community member'}</span><button type="button" disabled={busy} onClick={async () => { setBusy(true); setError(''); try { await logout(); } catch { setError('Could not sign out. Please try again.'); } finally { setBusy(false); } }}>Sign out</button>{error && <p role="alert">{error}</p>}</div>;
  return <form onSubmit={submit} aria-label="Sign in" className="login-form">
    <label>Email<input name="email" type="email" autoComplete="username" required disabled={busy}/></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" required disabled={busy}/></label>
    <button disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    {error && <p role="alert">{error}</p>}
  </form>;
}
