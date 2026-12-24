import assert from 'node:assert/strict';
import {chainModel,rdModel,productModel,demandModel,staffingModel,ledgerTemplates,toCsv,publicCases} from '../dist/research-lab.js';
import {sources,searchSources} from '../dist/engine.js';
import {reply as server} from '../api/answer.js';
import {reply as browser} from '../dist/local-answer.js';
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
let x=chainModel();close(x.base,12);close(x.alt,8.4);close(x.upstreamVAT,1.44);close(x.providerNet,2.16);close(x.chain,0);close(x.baseCash,112);close(x.altCash,112);
x=chainModel({currentShare:50,laterShare:50});close(x.alt,10.2);close(x.chain,1.8);close(x.eventualDelta,0);
x=chainModel({currentShare:0});close(x.alt,12);close(x.chain,3.6);close(x.eventualDelta,3.6);
assert.throws(()=>chainModel({currentShare:100,laterShare:1}));assert.throws(()=>chainModel({compute:101}));assert.equal(chainModel({sales:0}).eventualDelta,null);
close(rdModel().after,0);close(rdModel({computeEligible:0}).after,15);close(rdModel({profit:0}).cashBenefit,0);close(rdModel({profit:0}).addedLoss,100);
x=productModel();close(x.base.refund,20);close(x.alt.refund,16.4);close(x.alt.net,6);close(productModel({eligible:false}).alt.refund,0);
x=demandModel();close(x.alt,198);close(x.altVAT,11.88);close(x.needed,100/9);close(demandModel({growth:20}).altVAT,12.96);assert.throws(()=>demandModel({discount:100}));
close(staffingModel().rdAfter,31.25);close(staffingModel({newRd:15}).rdAfter,18.75);assert.throws(()=>staffingModel({newRd:90}));
assert.equal(ledgerTemplates.length,5);assert.ok(ledgerTemplates.every(x=>toCsv(x).startsWith('\uFEFF')&&x.headers.length>=10));
assert.equal(publicCases.length,9);assert.ok(publicCases.every(c=>c.refs.every(id=>Object.hasOwn(sources,id))));
assert.ok(searchSources('直真科技','research').includes('D12'));
for(const question of ['软件股估值变化与AI预算','AI编程研发效率如何变化','智能算力供给和直真科技成本结构','研发人员比例是怎么判断的','2026年财政收支和全国税收收入','训练算力是否研发加计扣除','200万元工资换算力怎么算增值税']){
 const a=server({question});const b=browser({question});assert.deepEqual(a,b);assert.ok(a.sections.length);console.log(question,a.status,a.sources.map(x=>x.id).join(','))
}
assert.equal(server({question:'软件股估值',as_of:'2026-11-01'}).status,'needs_verification')
console.log('Public lab: all model arithmetic, invalid ranges, templates, case citations, and offline API parity verified.');
