import assert from 'node:assert/strict';
import {sources} from '../dist/engine.js';
import {businessModels} from '../dist/business.js';
import worker from '../dist/server/index.js';
const ask=async (question,business_model)=>{const r=await worker.fetch(new Request('https://example.test/api/v1/ask',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question,business_model})}));return [r.status,await r.json()];};
const required={saas:'预收款',license:'即征即退',industrial:'嵌入式',api:'商用推理',deal:'软件并购'};
for(const m of businessModels){
 assert.ok(m.refs.every(id=>sources[id])&&sources[m.caseSource]);
 const [code,a]=await ask(m.questions[0],m.id);
 assert.equal(code,200);assert.equal(a.business_model,m.id);assert.ok(a.sources.length>0);assert.ok(a.sections.some(x=>x.title.includes(required[m.id])));
}
assert.equal((await ask('增值税怎么判断','wrong'))[0],422);
assert.equal((await ask('按这个场景下一步怎么判断','industrial'))[1].status,'needs_inputs');
assert.equal((await ask('巴黎有什么好吃的','industrial'))[1].status,'out_of_scope');
console.log('five software business paths, sources, topic bounds and API input verified');
