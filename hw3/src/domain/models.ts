import {z} from 'zod';
export const teamSchema=z.object({id:z.string().regex(/^[a-z-]+$/),name:z.string().min(1).max(60)});
const score=z.number().int().min(0).max(99);
export const matchSchema=z.object({id:z.string().min(1),date:z.iso.datetime(),home:z.string(),away:z.string(),status:z.enum(['final','pending','postponed']),homeScore:score.nullable(),awayScore:score.nullable()}).refine(m=>m.home!==m.away,{message:'Distinct teams required'}).refine(m=>m.status==='final'?m.homeScore!==null&&m.awayScore!==null:m.homeScore===null&&m.awayScore===null,{message:'Only final matches have scores'});
export const standingSchema=z.object({teamId:z.string(),played:score,won:score,drawn:score,lost:score,goalsFor:z.number().int().nonnegative(),goalsAgainst:z.number().int().nonnegative(),points:z.number().int().nonnegative(),position:z.number().int().positive(),delta:z.number().int()});
export const reactionInput=z.object({matchId:z.string().min(1).max(80),text:z.string().trim().min(1).max(240)}).strict();
export const reactionSchema=reactionInput.extend({id:z.uuid(),date:z.iso.datetime()});
export const snapshotSchema=z.object({source:z.literal('Reproducible simulated dataset v1'),revision:z.number().int().nonnegative(),teams:z.array(teamSchema).max(32),matches:z.array(matchSchema).max(1000),reactions:z.array(reactionSchema).max(100)}).superRefine((data,ctx)=>{
 const ids=new Set(data.teams.map(t=>t.id));if(ids.size!==data.teams.length)ctx.addIssue({code:'custom',message:'Duplicate team'});
 for(const m of data.matches)if(!ids.has(m.home)||!ids.has(m.away))ctx.addIssue({code:'custom',message:'Unknown match team'});
 const matchIds=new Set(data.matches.map(m=>m.id));for(const r of data.reactions)if(!matchIds.has(r.matchId))ctx.addIssue({code:'custom',message:'Unknown reaction match'});
});
export type Match=z.infer<typeof matchSchema>;export type Snapshot=z.infer<typeof snapshotSchema>;export type Standing=z.infer<typeof standingSchema>;
// Deduplicate by id deterministically: newest dated version, then canonical JSON tie-break.
export function sortedMatches(input:readonly Match[]):Match[]{const unique=new Map<string,Match>();for(const raw of input){const m=matchSchema.parse(raw),old=unique.get(m.id);if(!old||m.date>old.date||m.date===old.date&&JSON.stringify(m)>JSON.stringify(old))unique.set(m.id,m);}return [...unique.values()].sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));}
export function seed():Snapshot{return snapshotSchema.parse({source:'Reproducible simulated dataset v1',revision:0,teams:[{id:'man-dan',name:'Man Dan FC'},{id:'north',name:'North Athletic'},{id:'harbor',name:'Harbor City'},{id:'riverside',name:'Riverside FC'},{id:'vale',name:'Vale United'},{id:'south',name:'South Rovers'}],matches:[
 {id:'m1',date:'2026-12-01T15:00:00Z',home:'man-dan',away:'south',status:'final',homeScore:2,awayScore:0},
 {id:'m2',date:'2026-12-05T15:00:00Z',home:'north',away:'man-dan',status:'final',homeScore:2,awayScore:1},
 {id:'m3',date:'2026-12-09T15:00:00Z',home:'man-dan',away:'harbor',status:'final',homeScore:0,awayScore:1},
 {id:'m4',date:'2026-12-13T15:00:00Z',home:'riverside',away:'man-dan',status:'final',homeScore:3,awayScore:0},
 {id:'m5',date:'2026-12-10T15:00:00Z',home:'vale',away:'south',status:'final',homeScore:2,awayScore:0},
 {id:'m6',date:'2026-12-11T15:00:00Z',home:'harbor',away:'north',status:'final',homeScore:0,awayScore:0},
 {id:'m7',date:'2026-12-20T15:00:00Z',home:'man-dan',away:'vale',status:'pending',homeScore:null,awayScore:null},
 {id:'m8',date:'2026-12-22T15:00:00Z',home:'south',away:'man-dan',status:'postponed',homeScore:null,awayScore:null}],reactions:[{id:'00000000-0000-4000-8000-000000000001',date:'2026-12-13T17:00:00Z',matchId:'m4',text:'Three tough results. We keep showing up.'}]});}
