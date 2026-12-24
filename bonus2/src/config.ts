import {config} from 'dotenv';
import {z} from 'zod';
config({quiet:true});
export const settingsSchema=z.object({DATABASE_URL:z.string().url().refine(v=>/^postgres(?:ql)?:/.test(v)),MONGODB_URI:z.string().regex(/^mongodb(?:\+srv)?:\/\//),PORT:z.coerce.number().int().min(1024).max(65535).default(4196),WEB_ORIGIN:z.string().url().default('http://127.0.0.1:4178')});
export function settings(){return settingsSchema.parse(process.env);}
export function runtimeSettings(){const env=settings();const appURL=z.string().url().refine(v=>/^postgres(?:ql)?:/.test(v)).parse(process.env.APP_DATABASE_URL);return {...env,DATABASE_URL:appURL};}
