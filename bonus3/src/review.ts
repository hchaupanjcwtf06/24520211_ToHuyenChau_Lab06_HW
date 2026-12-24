import {z} from 'zod';
import type {AuditReport} from './audit.js';
import {prContextSchema} from './tools.js';
export const findingSchema=z.object({id:z.string().max(80),severity:z.enum(['info','medium','high']),finding:z.string().max(300),evidence:z.string().max(1000),reference:z.string().max(200),baseline:z.string().max(300),remediation:z.string().max(500)}).strict();
export const reviewSchema=z.object({context:prContextSchema,findings:z.array(findingSchema).max(25),metrics:z.object({candidateLCP:z.number().nullable(),baselineLCP:z.number().nullable(),candidateINP:z.number().nullable(),baselineINP:z.number().nullable()}),model_summary:z.string().max(2000).nullable(),human_signoff_required:z.literal(true)}).strict();
export type Review=z.infer<typeof reviewSchema>;
export function deriveReview(context:z.infer<typeof prContextSchema>,candidate:AuditReport,baseline:AuditReport):Review{
 const before=new Set(baseline.violations.map(v=>v.id));const findings=candidate.violations.slice(0,20).map(v=>findingSchema.parse({id:v.id,severity:v.impact==='critical'||v.impact==='serious'?'high':'medium',finding:v.description,evidence:v.targets.join(', ')+' | '+v.evidence.join(' '),reference:'bonus3/preview/index.html',baseline:before.has(v.id)?'Also observed in baseline':'New relative to this measured baseline',remediation:v.id==='button-name'?'Give the control a visible accessible name or an accurate aria-label.':'Resolve the reported accessibility rule and verify the same preview again.'}));
 return reviewSchema.parse({context,findings,metrics:{candidateLCP:candidate.metrics.LCP,baselineLCP:baseline.metrics.LCP,candidateINP:candidate.metrics.INP,baselineINP:baseline.metrics.INP},model_summary:null,human_signoff_required:true});
}
export function safeCell(value:string){return value.slice(0,2000).replace(/[\u202a-\u202e\u2066-\u2069]/g,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/@/g,'&#64;').replace(/:/g,'&#58;').replace(/[\r\n]+/g,' ').replace(/[\\`|[\]*_]/g,'\\$&');}
export function renderReview(input:unknown){const review=reviewSchema.parse(input),m=review.metrics,metric=(value:number|null)=>value===null?'unavailable':value.toFixed(0)+' ms';
 const lines=['<!-- bonus03-review -->','## Read-only preview review','',review.context.source==='github_pull_request'?'PR #'+review.context.number+' · source `'+review.context.head_sha+'`':'Controlled local fixture; this is not live PR proof.','','| Severity | Finding | Evidence | Route / file | Baseline | Remediation |','|---|---|---|---|---|---|'];
 if(review.findings.length===0)lines.push('| info | No configured accessibility violations observed | Actual audited snapshot | / | Same configured rules | Human review still required |');
 for(const row of review.findings)lines.push('| '+[row.severity,row.finding,row.evidence,row.reference,row.baseline,row.remediation].map(safeCell).join(' | ')+' |');
 lines.push('','Measured LCP: candidate '+metric(m.candidateLCP)+'; baseline '+metric(m.baselineLCP)+'.','Measured INP: candidate '+metric(m.candidateINP)+'; baseline '+metric(m.baselineINP)+'.','Single samples are diagnostic. An unavailable metric is not zero and supports no performance-regression conclusion. Baseline is the fixed /baseline reference fixture, not a measured previous Git commit.');
 if(review.model_summary)lines.push('','Model synthesis (untrusted text, checked against recorded evidence): '+safeCell(review.model_summary));
 lines.push('','**Human maintainer sign-off is required before merging.**','- [ ] A maintainer reviewed the actual evidence and approved the changes.','','This bot has no merge or source-write tool. It does not approve its own review.');return lines.join('\n')+'\n';
}
