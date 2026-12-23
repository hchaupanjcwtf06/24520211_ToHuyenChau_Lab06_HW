import * as Sentry from '@sentry/react';import {onLCP,onINP,onCLS,type Metric} from 'web-vitals';
type Vital={name:string;value:number;unit:'millisecond'|'none'};
declare global {interface Window {__HW03_VERIFY__?:{vitals:Vital[];send:()=>Promise<{eventId:string;flushed:boolean}>};}}
export function cleanMessage(message:string){return message.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[email]').replace(/(?:AIza[\w-]{20,}|(?:token|password|secret|api.?key)\s*[:=]\s*\S+)/gi,'[redacted]');}
export function startTelemetry(){
 const dsn=import.meta.env.VITE_SENTRY_DSN;if(!dsn)return;
 Sentry.init({dsn,environment:location.hostname==='localhost'||location.hostname==='127.0.0.1'?'local-validation':'staging',release:'hw03@1.0.0',dataCollection:{userInfo:false,cookies:false,httpHeaders:false,httpBodies:[],urlQueryParams:false,stackFrameVariables:false,frameContextLines:0,databaseQueryData:false,queues:false,genAI:{inputs:false,outputs:false},mcp:{inputs:false,outputs:false},graphQL:{document:false,variables:false}},integrations:[Sentry.browserTracingIntegration()],tracesSampleRate:1,tracePropagationTargets:[/^\/api\//],beforeBreadcrumb:()=>null,beforeSend:event=>{
  delete event.user;delete event.request;delete event.breadcrumbs;delete event.extra;
  for(const value of event.exception?.values??[])if(value.value)value.value=cleanMessage(value.value);
  if(event.message)event.message=cleanMessage(event.message);return event;
 },beforeSendTransaction:event=>{delete event.user;delete event.request;delete event.breadcrumbs;return event;},beforeSendMetric:metric=>({...metric,attributes:{application:'hw03',route:'/'}})});
 const vitals:Vital[]=[];const record=(m:Metric)=>{const vital:Vital={name:m.name,value:m.value,unit:m.name==='CLS'?'none':'millisecond'};vitals.push(vital);Sentry.metrics.distribution(`webvital.${m.name.toLowerCase()}`,m.value,{unit:vital.unit,attributes:{route:'/'}});};
 onLCP(record,{reportAllChanges:true});onINP(record,{reportAllChanges:true});onCLS(record,{reportAllChanges:true});
 if(new URLSearchParams(location.search).get('telemetry')==='verify')window.__HW03_VERIFY__={vitals,send:async()=>{const eventId=Sentry.captureException(new Error('HW03 controlled telemetry verification'),{tags:{verification:'hw03-controlled'}});return {eventId,flushed:await Sentry.flush(10000)};}};
}
