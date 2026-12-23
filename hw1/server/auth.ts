import { applicationDefault, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import type { RequestHandler } from 'express';
import { z } from 'zod';

export type Identity = { uid: string; name: string };
export type TokenVerifier = (token: string) => Promise<Identity>;
export const verifyFirebase: TokenVerifier = async token => {
  const app = getApps()[0] ?? initializeApp({ credential: applicationDefault(), projectId: z.string().min(1).parse(process.env.FIREBASE_PROJECT_ID) });
  const decoded = await getAuth(app).verifyIdToken(token, true);
  return { uid: decoded.uid, name: typeof decoded.name === 'string' ? decoded.name.slice(0, 80) : 'Community member' };
};
export function firebaseGuard(verify: TokenVerifier = verifyFirebase): RequestHandler {
  return async (req, res, next) => {
    const match = /^Bearer ([^\s]+)$/.exec(req.header('authorization') ?? '');
    if (!match?.[1]) { res.status(401).json({ error: 'Sign in required' }); return; }
    try { res.locals.identity = await verify(match[1]); }
    catch { res.status(401).json({ error: 'Invalid or expired sign-in' }); return; }
    next();
  };
}
