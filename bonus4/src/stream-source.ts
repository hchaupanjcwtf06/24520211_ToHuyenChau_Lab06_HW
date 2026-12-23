export const sourceText=Array.from({length:12},(_,index)=>`Observation ${index+1}: check the bytes, name the limit, keep the interface ready for the next interaction. A small measured change is more useful than a promised score. `).join('');
export const tokens=sourceText.match(/.{1,4}/g)??[];
export const tokenInterval=4;
