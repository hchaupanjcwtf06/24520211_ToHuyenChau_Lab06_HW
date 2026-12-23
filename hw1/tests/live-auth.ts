import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { applicationDefault, initializeApp as initializeAdmin, deleteApp as deleteAdmin } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import request from 'supertest';
import { createApp } from '../server/app';
import { z } from 'zod';

// Real Firebase integration: creates only an isolated temporary account and deletes it afterwards.
const admin = initializeAdmin({ credential: applicationDefault(), projectId: z.string().min(1).parse(process.env.FIREBASE_PROJECT_ID) });
const client = initializeApp({ apiKey: z.string().min(1).parse(process.env.VITE_FIREBASE_API_KEY), projectId: z.string().min(1).parse(process.env.VITE_FIREBASE_PROJECT_ID) });
let uid: string | undefined;
let phase = 'create temporary account';
try {
  const email = `hw1-${randomUUID()}@example.test`;
  const password = `Hw1-${randomUUID()}!`;
  const record = await getAdminAuth(admin).createUser({ email, password, displayName: 'HW1 demo' });
  uid = record.uid;
  const auth = getAuth(client);
  const states: boolean[] = [];
  const stop = onAuthStateChanged(auth, user => states.push(Boolean(user)));
  phase = 'email/password sign-in';
  const result = await signInWithEmailAndPassword(auth, email, password);
  const idToken = await result.user.getIdToken();
  phase = 'Admin token verification';
  const response = await request(createApp()).get('/api/v2/session').set('Authorization', `Bearer ${idToken}`);
  if (response.status !== 200 || response.body.uid !== uid) throw new Error('Live token verification failed');
  phase = 'logout and auth listener';
  await signOut(auth);
  await new Promise(resolve => setTimeout(resolve, 100));
  stop();
  if (auth.currentUser || !states.includes(true) || states.at(-1) !== false) throw new Error('Live logout/listener failed');
  console.info('PASS live Firebase email/password login, Admin token verification, logout and listener cleanup');
} catch (error: unknown) {
  console.error(`BLOCKED live Firebase auth (${phase}):`, error && typeof error === 'object' && 'code' in error ? String(error.code) : 'service check failed');
  process.exitCode = 1;
} finally {
  if (uid) { await getAdminAuth(admin).deleteUser(uid); console.info('Temporary Firebase account cleaned up'); }
  await deleteApp(client);
  await deleteAdmin(admin);
}
