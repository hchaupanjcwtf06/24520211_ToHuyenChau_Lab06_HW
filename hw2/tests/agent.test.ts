import {test,expect} from 'vitest';import {MockLanguageModelV4} from 'ai/test';import {createAgent} from '../src/agent.js';
test('actual ToolLoopAgent stops a repeatedly tool-calling model after exactly 15 steps across continuations',async()=>{
 const model=new MockLanguageModelV4({doGenerate:{content:[{type:'tool-call',toolCallId:'scan',toolName:'scan_env_secrets',input:'{"path":"fixture"}'}],finishReason:{unified:'tool-calls',raw:undefined},usage:{inputTokens:{total:1,noCache:1,cacheRead:0,cacheWrite:0},outputTokens:{total:1,text:0,reasoning:0}},warnings:[]}});
 let calls=0;const runner=createAgent(model,{callTool:async()=>{calls++;return {content:[],structuredContent:{ok:true,data:{count:0,findings:[]}}};}});
 expect(Object.keys(runner.agent.settings.tools??{})).toHaveLength(3);
 await runner.generate([{role:'user',content:'Keep scanning'}]);expect(runner.steps).toBe(15);expect(calls).toBe(15);expect(model.doGenerateCalls).toHaveLength(15);
 await expect(runner.generate([{role:'user',content:'Continue'}])).rejects.toThrow('budget');expect(calls).toBe(15);
});
