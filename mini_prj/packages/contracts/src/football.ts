import {z} from 'zod';import {matchContract} from './index.js';
export type Match=z.infer<typeof matchContract>;
export const club='Man Dan FC';
export const simulatedMatches:Match[]=[
 {id:'demo-1',date:'2026-12-01T14:00:00Z',home:club,away:'Harbor',status:'final',homeScore:2,awayScore:0},
 {id:'demo-2',date:'2026-12-05T14:00:00Z',home:'Cedar',away:club,status:'final',homeScore:1,awayScore:0},
 {id:'demo-3',date:'2026-12-09T14:00:00Z',home:club,away:'River',status:'final',homeScore:0,awayScore:2},
 {id:'demo-4',date:'2026-12-12T14:00:00Z',home:'River',away:'Harbor',status:'final',homeScore:3,awayScore:0},
 {id:'demo-5',date:'2026-12-15T14:00:00Z',home:'Cedar',away:club,status:'final',homeScore:1,awayScore:0},
 {id:'demo-6',date:'2026-12-28T14:00:00Z',home:club,away:'Harbor',status:'pending',homeScore:null,awayScore:null}
];
export function canonicalMatches(input:readonly Match[]){const byId=new Map<string,Match>();for(const candidate of input){const match=matchContract.parse(candidate),old=byId.get(match.id);if(!old||Date.parse(match.date)>Date.parse(old.date)||(Date.parse(match.date)===Date.parse(old.date)&&JSON.stringify(match)>JSON.stringify(old)))byId.set(match.id,match);}return [...byId.values()].sort((a,b)=>Date.parse(a.date)-Date.parse(b.date)||a.id.localeCompare(b.id,'en'));}
export function losingStreak(input:readonly Match[],team=club){let count=0;for(const match of canonicalMatches(input).filter(m=>m.status==='final'&&(m.home===team||m.away===team)).reverse()){const own=match.home===team?match.homeScore!:match.awayScore!,opponent=match.home===team?match.awayScore!:match.homeScore!;if(own>=opponent)break;count++;}return count;}
export interface Standing{team:string;played:number;points:number;for:number;against:number;position:number;delta:number;}
export function standings(input:readonly Match[]){const matches=canonicalMatches(input),teams=[...new Set(matches.flatMap(m=>[m.home,m.away]))].sort();const finals=matches.filter(m=>m.status==='final');
 const rank=(list:Match[])=>{const rows=new Map(teams.map(team=>[team,{team,played:0,points:0,for:0,against:0}]));for(const m of list){for(const home of [true,false]){const row=rows.get(home?m.home:m.away)!,own=home?m.homeScore!:m.awayScore!,opponent=home?m.awayScore!:m.homeScore!;row.played++;row.for+=own;row.against+=opponent;row.points+=own>opponent?3:own===opponent?1:0;}}return [...rows.values()].sort((a,b)=>b.points-a.points||(b.for-b.against)-(a.for-a.against)||b.for-a.for||a.team.localeCompare(b.team,'en'));};
 const previous=rank(finals.slice(0,-1));return rank(finals).map((row,index):Standing=>({...row,position:index+1,delta:previous.findIndex(r=>r.team===row.team)-index}));
}
export function secondFromBottom(rows:readonly Standing[]){return rows.length>=2?rows[rows.length-2]!:null;}
