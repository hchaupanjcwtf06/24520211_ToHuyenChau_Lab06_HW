import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { z } from 'zod';
export async function liveAccount() {
  const admin = getApps()[0] ?? initializeApp({ credential: applicationDefault(), projectId: z.string().parse(process.env.FIREBASE_PROJECT_ID) });
  const email = `hw1-${randomUUID()}@example.test`;
  const password = `Hw1-${randomUUID()}!`;
  const record = await getAuth(admin).createUser({ email, password, displayName: 'Community demo' });
  return { uid: record.uid, email, password, cleanup: () => getAuth(admin).deleteUser(record.uid) };
}
