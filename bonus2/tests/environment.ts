import {inject} from 'vitest';
process.env.DATABASE_URL=inject('databaseURL');process.env.APP_DATABASE_URL=inject('runtimeURL');process.env.MONGODB_URI=inject('mongoURL');
declare module 'vitest'{export interface ProvidedContext{databaseURL:string;runtimeURL:string;mongoURL:string}}
