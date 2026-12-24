export const fieldLabels={sales:'原不含税销售额',wages:'原工资总额',other:'其他可抵扣进项',output:'销项税率',compute:'外购算力净价',rate:'算力税率',share:'本期可抵比例',salesDelta:'未税销售增减'};
const caseFields=Object.keys(fieldLabels);
const pctFields=new Set(['output','rate','share']);
export const benchmark={sales:1000,wages:500,other:12,output:6,compute:200,rate:6,share:100,salesDelta:0};
const own=(x,k)=>Object.hasOwn(x,k);
const numeric='([+-]?[0-9][0-9,]*(?:\\.[0-9]+)?)';
const sep='(?:为|是|有|约|共|改为|改成|调到|调为|变为|增加到|减少到)?[：:=\\s]*';
const amount='\\s*(亿元|万元|元)';
const percent='\\s*%';
const rules={
 sales:['原不含税销售额|原未税销售额|原销售额|原不含税收入|不含税销售额|不含税收入',amount],
 wages:['原工资总额|原工资|工资总额',amount],
 other:['其他可抵扣进项|其他可抵进项|其他进项税额|其他进项',amount],
 output:['软件销项税率|销项税率|销售税率|销项',percent],
 compute:['外购算力净价|算力不含税价|算力净价|算力采购额|外购算力|算力价格',amount],
 rate:['外购算力税率|算力进项税率|算力税率',percent],
 share:['算力进项当期可抵比例|本期可抵比例|当期可抵比例|可抵扣比例|可抵比例|本期可抵|只能抵扣|只能抵|抵扣比例|可抵扣|能抵扣',percent],
 salesDelta:['未税销售增减|不含税销售增减|销售额增加|销售额减少|销售额增长|未税收入增加|未税收入减少|未税销售增加|未税销售减少',amount],
};
function patchFrom(q){
 const out={};
 for(const [k,[words,suffix]] of Object.entries(rules)){
   const m=q.match(new RegExp('('+words+')'+sep+numeric+suffix,'i'));
   if(!m)continue;
   let n=Number(m[2].replaceAll(',',''));
   if(!pctFields.has(k)){n*=({亿元:10000,万元:1,元:.0001}[m[3]]);if(k==='salesDelta'&&m[1].includes('减少'))n=-Math.abs(n);}
   out[k]=n;
 }
 if(/(?:抵扣|可抵|能抵|只能抵)(?:比例)?(?:为|是|到|剩|了)?\s*(?:一半|半数|五成)/.test(q))out.share=50;
 if(/(?:销项税率|销售税率)\s*(?:也)?不变/.test(q))delete out.output;
 if(/(?:销售额|收入|销量)(?:及税率)?\s*(?:保持)?不变/.test(q))out.salesDelta=0;
 if(/(?:完全|全部|永久)(?:不能|不可)(?:再)?抵扣/.test(q))out.share=0;
 return out;
}
function validatedScenario(value){
 if(!value||typeof value!=='object'||Array.isArray(value)||caseFields.some(k=>typeof value[k]!=='number'||!Number.isFinite(value[k])))throw Error('试算需要八个数值字段；金额用万元，税率和抵扣比例用 0–100。');
 return Object.fromEntries(caseFields.map(k=>[k,value[k]]));
}
export function interpretScenario(question,body){
 if(body.scenario!==undefined)return {inputs:validatedScenario(body.scenario),from:'你填写的参数',assumptions:[]};
 const q=question.normalize('NFKC');
 const patch=patchFrom(q);const n=Object.keys(patch).length;
 if(!n)return null;
 const benchmarkNamed=/标准算例|默认算例|默认案例|原来的例子|原算例|刚才的例子/.test(q);
 const follow=/^\s*(?:那|如果|还|再|则|把)|沿用|上一个|上一题|刚才|其他(?:条件)?不变|仍然|只改|改成|改为|呢[？?]?$/.test(q);
 const lastContext=body.scenario_context;
 const past=(body.history||[]).at(-1)||'';
 const standardPast=/200\s*万元.{0,9}工资.{0,9}换.{0,9}算力|标准算例|默认算例/.test(past);
 let prior=null, from='你给的数字';
 if(n<caseFields.length&&follow&&lastContext!==undefined&&lastContext!==null){
    prior=validatedScenario(lastContext); from='沿用上一轮已算的条件';
 }else if(n<caseFields.length&&(benchmarkNamed||(follow&&standardPast))){
    prior=benchmark;from='沿用标准算例的条件';
 }
 if(!prior&&n<2&&!/试算|算一下|算税|应纳|缴多少|少交|怎么变|税负|本期能抵|只能抵|假设|改[为成]/.test(q))return null;
 const inputs={...(prior||{}),...patch};
 const assumptions=[];
 if(!own(inputs,'salesDelta')&&caseFields.filter(k=>k!=='salesDelta').every(k=>own(inputs,k))){
    inputs.salesDelta=0; assumptions.push('未给销售额变动，本次按未税销售额不变。');
 }
 const missing=caseFields.filter(k=>!own(inputs,k));
 if(!missing.length)return {inputs:validatedScenario(inputs),from,assumptions};
 return {missing,partial:inputs,from,assumptions};
}
export function formatInputs(x) {
 return Object.entries(fieldLabels).map(([k,label])=>label+' '+x[k]+(pctFields.has(k)?'%':' 万元')).join('；')+'。';
}
