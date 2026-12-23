import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut, type Auth, type User } from 'firebase/auth';
import { useEffect, useState } from 'react';

export const auth = getAuth(initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
}));
export function observeAuth(instance: Auth, next: (user: User | null) => void) {
  return onAuthStateChanged(instance, next);
}
export function useSession() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => observeAuth(auth, current => { setUser(current); setReady(true); }), []);
  return { user, ready };
}
export const login = (email: string, password: string) => signInWithEmailAndPassword(auth, email, password);
export const logout = () => signOut(auth);
export async function token() {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in before posting');
  return user.getIdToken();
}
