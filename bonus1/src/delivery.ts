import {newPost,postRecord,type PostInput} from './contract.js';
export class DeliveryError extends Error{constructor(message:string,readonly retryable:boolean){super(message);this.name='DeliveryError';}}
export async function deliverPost(input:PostInput,signal?:AbortSignal,timeoutMs=8000){const body=newPost.parse(input);const bounded=AbortSignal.timeout(timeoutMs),combined=signal?AbortSignal.any([signal,bounded]):bounded;let response:Response;
 try{response=await fetch('/api/posts',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:combined});}catch{if(signal?.aborted)throw new DOMException('Cancelled','AbortError');throw new DeliveryError(bounded.aborted?'Confirmation timed out. Retry safely with the same ID.':'Connection interrupted. Your message is preserved.',true);}
 if(!response.ok){const retryable=response.status===408||response.status===429||response.status>=500;throw new DeliveryError(retryable?'Service temporarily unavailable. Retry safely.':'Request rejected. Review your text or access before resending.',retryable);}
 try{return postRecord.parse(await response.json());}catch{throw new DeliveryError('Server response could not be verified. Please review the feed before retrying.',false);}
}
