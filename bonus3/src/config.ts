import {config} from 'dotenv';
import {z} from 'zod';
config({quiet:true});
export const settingsSchema=z.object({PORT:z.coerce.number().int().min(1024).max(65535).default(4199),PREVIEW_ORIGIN:z.url().refine(value=>{const url=new URL(value);return url.protocol==='http:'&&url.hostname==='127.0.0.1'&&url.pathname==='/'&&!url.search&&!url.username&&!url.password;},'Fixed loopback HTTP preview origin required').default('http://127.0.0.1:4188'),MCP_ALLOWED_ORIGIN:z.url().default('http://127.0.0.1:4199')});
export function settings(){return settingsSchema.parse(process.env);}
