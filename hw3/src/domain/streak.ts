import {sortedMatches,type Match} from './models.js';
export function lossStreak(matches:readonly Match[],teamId:string){let count=0;for(const m of sortedMatches(matches).reverse()){
 if(m.status!=='final'||m.home!==teamId&&m.away!==teamId)continue;
 const own=m.home===teamId?m.homeScore!:m.awayScore!,other=m.home===teamId?m.awayScore!:m.homeScore!;
 if(own>=other)break;count++;
 }return count;}
