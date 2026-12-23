import { z } from 'zod';
export const scanInput=z.strictObject({path:z.string().min(1).max(300).default('.')});
export const auditInput=z.strictObject({url:z.url().max(2048)});
export const patchInput=z.strictObject({path:z.literal('fixture/broken.html'),action:z.enum(['preview','apply']).default('preview'),proposalId:z.string().regex(/^[a-f0-9]{64}$/).optional()});
export const outputSchema=z.object({ok:z.boolean(),data:z.record(z.string(),z.unknown()).optional(),error:z.string().optional()});
export class ToolkitError extends Error {}
export function result(data:Record<string,unknown>) {const value=outputSchema.parse({ok:true,data});return {content:[{type:'text' as const,text:JSON.stringify(value)}],structuredContent:value};}
export function failure(error:unknown) {const value={ok:false,error:error instanceof ToolkitError?error.message:'Operation unavailable'};return {content:[{type:'text' as const,text:JSON.stringify(value)}],structuredContent:value,isError:true};}
