import {feedHintSchema} from './feed-contract.js';
export class EventGate{
 private readonly revisions=new Map<string,number>();
 accept(input:unknown){const parsed=feedHintSchema.safeParse(input);if(!parsed.success)return false;const event=parsed.data,previous=this.revisions.get(event.id);if(previous!==undefined&&previous>=event.revision)return false;this.revisions.delete(event.id);this.revisions.set(event.id,event.revision);if(this.revisions.size>500)this.revisions.delete(this.revisions.keys().next().value!);return true;}
}
