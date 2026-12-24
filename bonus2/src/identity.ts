import {applicationDefault,getApps,initializeApp} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
export type VerifyIdentity=(token:string)=>Promise<{uid:string}>;
export const verifyFirebase:VerifyIdentity=async token=>{
 const name='bonus02-identity';const app=getApps().find(app=>app.name===name)??initializeApp({credential:applicationDefault(),...(process.env.FIREBASE_PROJECT_ID?{projectId:process.env.FIREBASE_PROJECT_ID}:{})},name);
 const verified=await getAuth(app).verifyIdToken(token,true);
 return {uid:verified.uid};
};
