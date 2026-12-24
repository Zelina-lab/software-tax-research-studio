import assert from 'node:assert/strict';
import {reply,knowledgeCounts,knowledgeCatalog} from '../api/answer.js';
import {reply as browser,knowledgeCounts as bCounts} from '../dist/local-answer.js';
import {industryRows} from '../api/industry.js';
import {sources,policies,policyState} from '../dist/engine.js';
assert.deepEqual(knowledgeCounts(),bCounts());
const counts=knowledgeCounts();
assert.equal(counts.periods,14);assert.equal(counts.observations,263);assert.ok(counts.topics>=77);
for(const row of industryRows){assert.equal(row.length,22);assert.ok(sources[row[2]].url.startsWith('https://'));assert.ok(sources[row[2]].date);assert.ok(row[3]>0);}
for(const x of knowledgeCatalog()){assert.ok(x.sources.length);assert.ok(x.sources.every(id=>sources[id]));}
const asks=[
 ['今年软件行业的产值如何变化','answered','132,352','D2'],
 ['2026年软件行业全年收入','needs_verification','尚无','D2'],
 ['2025年软件行业收入','answered','154,831','D1'],
 ['2026年上半年软件业收入','answered','77,182','M06'],
 ['软件行业历年收入趋势','answered','年度','Y21'],
 ['今年软件行业增加值','answered','58,522','NBS26'],
 ['2025年软件行业平均工资是多少','answered','248752','WAGE25'],
 ['2026年全国智能算力规模','answered','2592','DIG26'],
 ['用友网络今年亏损如何','answered','12.47','YON26'],
 ['最新政策更新','needs_verification','2027年1月1日','P24'],
 ['新版增值税申报表何时生效','needs_verification','2027年1月1日','P24'],
 ['税务行政复议规则第63号','needs_verification','2027年1月1日','P63'],
 ['小型微利企业所得税优惠','answered','5%','PSMALL'],
 ['数电发票红冲','answered','数电发票','PINV'],
 ['平台涉税信息报送','answered','国务院令810号','P810'],
 ['研发预缴如何享受','answered','7月','PRDPRE'],
 ['企业所得税税前扣除凭证','answered','真实','PDED'],
 ['税前扣除凭证是增值税抵扣吗','answered','凭证','PDED'],
 ];
for(const [question,status,expected,id] of asks){const a=reply({question}),b=browser({question});assert.deepEqual(a,b,question);assert.equal(a.status,status,question+': '+a.status);assert.ok(JSON.stringify(a.sections).includes(expected),question);assert.ok(a.sources.some(s=>s.id===id),question+' source');}
assert.equal(policyState(policies.P24,{asOf:'2026-12-24',jurisdiction:'全国'}),'尚未生效');
assert.equal(policyState(policies.P24,{asOf:'2026-11-01',jurisdiction:'全国'}),'该日尚未发文');
assert.ok(policyState(policies.P63,{asOf:'2027-01-01',jurisdiction:'全国'}).includes('超出证据快照'));
assert.equal(reply({question:'2026年软件行业收入',as_of:'2026-05-01'}).sources[0].id,'M03');
assert.equal(reply({question:'去年呢',history:['今年软件行业收入如何变化']}).sources[0].id,'D1');
assert.equal(reply({question:'中国大陆以外某外星球未知事项'}).status,'out_of_scope');
console.log('Industry & policy: all data, citations, historical boundaries, 18 representative questions and local/API parity passed.');
