import {z} from 'zod';
export const inspected=z.strictObject({verified:z.literal(true),retained:z.literal(false),image:z.strictObject({format:z.enum(['png','jpeg','webp']),mime:z.enum(['image/png','image/jpeg','image/webp']),width:z.number().int().positive(),height:z.number().int().positive(),bytes:z.number().int().positive()})});
