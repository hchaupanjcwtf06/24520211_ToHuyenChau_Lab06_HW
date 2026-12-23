import {onINP} from 'web-vitals';
declare global{interface Window{boundaryVitals?:{INP?:number};}}
export function measureVitals(){if(new URLSearchParams(location.search).get('measure')!=='1')return;window.boundaryVitals={};onINP(metric=>{window.boundaryVitals={INP:metric.value};},{reportAllChanges:true});}
