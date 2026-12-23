import {z} from 'zod';import {teamSchema,sortedMatches,standingSchema,type Match,type Standing} from './models.js';
export function standings(rawTeams:unknown,matches:readonly Match[]):Standing[]{
 const teams=z.array(teamSchema).parse(rawTeams);if(new Set(teams.map(t=>t.id)).size!==teams.length)throw new Error('Duplicate teams');
 const rows=new Map(teams.map(t=>[t.id,{teamId:t.id,played:0,won:0,drawn:0,lost:0,goalsFor:0,goalsAgainst:0,points:0,position:1,delta:0}]));
 for(const m of sortedMatches(matches)){
  const home=rows.get(m.home),away=rows.get(m.away);if(!home||!away)throw new Error('Unknown team');if(m.status!=='final')continue;
  const h=m.homeScore!,a=m.awayScore!;home.played++;away.played++;home.goalsFor+=h;home.goalsAgainst+=a;away.goalsFor+=a;away.goalsAgainst+=h;
  if(h===a){home.drawn++;away.drawn++;home.points++;away.points++;}else{const winner=h>a?home:away,loser=h>a?away:home;winner.won++;winner.points+=3;loser.lost++;}
 }
 return [...rows.values()].sort((a,b)=>b.points-a.points||(b.goalsFor-b.goalsAgainst)-(a.goalsFor-a.goalsAgainst)||b.goalsFor-a.goalsFor||a.teamId.localeCompare(b.teamId,'en')).map((r,index)=>standingSchema.parse({...r,position:index+1}));
}
export function standingsWithDelta(teams:unknown,matches:readonly Match[]){const ordered=sortedMatches(matches);const last=ordered.filter(m=>m.status==='final').at(-1);const previous=standings(teams,ordered.filter(m=>m.id!==last?.id));const positions=new Map(previous.map(r=>[r.teamId,r.position]));return standings(teams,ordered).map(r=>({...r,delta:(positions.get(r.teamId)??r.position)-r.position}));}
export const secondFromBottom=(rows:readonly Standing[])=>rows.length<2?null:rows[rows.length-2]??null;
