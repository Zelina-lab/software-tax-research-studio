import {industryReply,industryRows} from './industry.js';
import {entries} from './knowledge.js';
import {businessModels} from '../dist/business.js';
import {skillOf,splitQuestion} from './skills.js';
import {interpretScenario,formatInputs,fieldLabels} from './scenario-language.js';
import {sector,sources,policies,snapshot,policyState,calculate,sourceType,isShuiwu} from '../dist/engine.js';
const corpus=entries.map(([id,title,keys,lead,points,sourceIds,suggestions])=>({id,title,keys,lead,points,sourceIds,suggestions}));
const byId=new Map(corpus.map(d=>[d.id,d]));
const examples=['今年软件行业的产值如何变化？','200万元工资换成算力，企业和供应链的增值税怎么变？','训练算力能做研发加计扣除吗？','软件并购时，股权收购和资产收购有什么区别？'];
const researchSnapshot='2026-12-24';
const policySupplement=sector.policy_supplement_through||snapshot;
const limits='仅供中国大陆软件业财税研究，不作申报结论。政策基准 '+snapshot+'；新增法规和产业资料核查至 '+researchSnapshot+'，逐条以原文及生效日为准；不实时联网。';
const disallowed=/身份证号\s*[:：]?\s*\d{8,}|银行卡号\s*[:：]?\s*\d{8,}|(?:sk-proj|sk-live|sk-test|api[_ -]?key)\s*[:=：-]\s*[a-z\d_-]{12,}/i;
const weighted=k=>['并购','重组','留抵','股权','个税','推理'].includes(k)?4:k.length>=5?8:k.length===4?6:k.length===3?4:2;
const generic=new Set(['增值税','进项','抵扣','算力','研发','用工','上海','消费','税率','api','税基','申报','退出']);
function keywords(doc,q) {
  const matches=doc.keys.filter(k=>q.includes(k));
  return matches.filter(k=>!matches.some(l=>l!==k&&l.includes(k))).reduce((s,k)=>s+(generic.has(k)?1:weighted(k)),0)+(q.includes(doc.title.toLowerCase())?20:0);
}
function sourceRows(ids,asOf,jurisdiction) {
  return [...new Set(ids)].filter(id=>Object.hasOwn(sources,id)).map(id=>{
    const s=sources[id],p=policies[id];
    return {id,title:s.title,url:s.url,kind:s.kind,status:p?policyState(p,{asOf,jurisdiction}):s.date&&s.date>asOf?'该日尚未发文':sourceType(s),jurisdiction:p?.area||null};
  });
}
export function reply(body){
  if(!body||typeof body!=='object'||Array.isArray(body)||typeof body.question!=='string')throw Error('question 必须是文字。');
  const question=body.question.trim();
  if(!question||question.length>600)throw Error('问题需要 1 至 600 个字符。');
  if(disallowed.test(question))throw Error('请删除个人证件号码、银行卡号或密钥，再用脱敏信息提问。');
  if(body.history!==undefined&&(!Array.isArray(body.history)||body.history.length>3||body.history.some(x=>typeof x!=='string'||x.length>600||disallowed.test(x))))throw Error('history 最多包含三条已脱敏问题。');
  for(const k of ['as_of','jurisdiction'])if(body[k]!==undefined&&typeof body[k]!=='string')throw Error(k+' 必须是文字。');
  const q=question.normalize('NFKC').toLowerCase();
  const year=(q.match(/(?:^|[^0-9])(20[0-9]{2})\s*年/)||[])[1];
  const industryOnly=/软件股|igv|估值|ai预算|企业预算|研发效率|ai编程|随机实验|metr|智能算力|直真科技|财政收支|全国税收收入|护城河/.test(q)&&!/适用税率|能否抵扣|申报|税收优惠|加计扣除|现行政策/.test(q);
  const supplementTopic=/小型微利|小规模纳税人|汇算清缴|所得税年度申报|高企认定|高新技术企业认定|研发预缴|研发加计预缴|折扣销售|税务行政复议规则|复议新规|63号|增值税申报表|新版申报表|24号公告|智赋万企|应用读本|平台涉税|平台报送|涉税信息|数电发票|红冲|税前扣除凭证|征管法|追征期限|偷税追征|政策更新|最新政策|最新法规|近期政策|12月政策|2027税务新规|生成式人工智能服务|ai合规|生成合成内容|人工智能合规|ai标识/.test(q);
  const datedEvidence=!/怎么交增值税|如何纳税|抵扣|税率|加计扣除/.test(q)&&/平均工资|薪酬水平|软件行业工资|软件业工资|研发经费|科技经费|研发强度数据|金山办公|用友网络|中望软件|税友软件|智能算力规模|全国算力|算力规模|数字产业|软件行业定义|统计范围|可比口径|同比计算/.test(q);
  const asOf=body.as_of||(supplementTopic?policySupplement:industryOnly||datedEvidence?researchSnapshot:(year&&year!==snapshot.slice(0,4))?year+'-12-31':snapshot);
  if(!/^\d{4}-\d\d-\d\d$/.test(asOf)||!Number.isFinite(Date.parse(asOf))||new Date(asOf).toISOString().slice(0,10)!==asOf)throw Error('as_of 应为有效的 YYYY-MM-DD 日期。');
  const explicitCity=q.match(/(?:上海|北京|深圳|杭州|广州|苏州|江苏|广东|浙江)/)?.[0];
  const jurisdiction=explicitCity||body.jurisdiction?.trim()||'全国';
  if(jurisdiction.length>60)throw Error('jurisdiction 太长。');
  const model=body.business_model==null?null:businessModels.find(x=>x.id===body.business_model);
  if(body.business_model!=null&&!model)throw Error('business_model 不在可用的软件业务类型列表内。');
  const base={business_model:model?.id||null,mode:'curated_retrieval',snapshot,as_of:asOf,jurisdiction,disclaimer:limits};
  const prevQuestion=(body.history||[]).at(-1)||'';
  const resolvedIndustry=q.length<=24&&/去年|上半年|前三季度|前\d+月|利润|出口|同比|增速/.test(q)&&/软件行业|软件业|软件业务/.test(prevQuestion)&&!/税|抵扣|研发|算力|工资/.test(q)&&!/软件|行业/.test(q)?'软件行业'+q+(/利润|出口|同比|增速|收入|营收|产值|规模/.test(q)?'':'收入'):q;
  const sectorResult=body.scenario?null:industryReply(resolvedIndustry,{...base,as_of:body.as_of||researchSnapshot},sourceRows,examples);
  if(sectorResult)return sectorResult;
  const proposal=interpretScenario(question,body);
  if(proposal?.inputs){
    const values=proposal.inputs;
    const v=calculate(values);
    const num=x=>x.toFixed(2);
    return {...base,status:'scenario',sections:[{title:'按给定假设试算',answer:'基准应纳 '+num(v.base)+' 万元，替代后 '+num(v.alt)+' 万元，本环节变动 '+num(v.delta)+' 万元。',details:[
      proposal.from+'：'+formatInputs(values),...proposal.assumptions,
      '基准：原未税销售额 × 销项税率 − 其他进项；替代后：按新销售额重算销项，再减其他进项及本期可抵的算力进项。应纳额不低于零。',
      '本期新增可抵算力进项 '+num(v.credit)+' 万元；简化期末留抵为 '+num(v.retainedAfter)+' 万元，不等于现金退款。',
      v.upstream!==null?'在终端销售不变、完整国内抵扣链、足额及时抵扣且无退款的假设下，上游对应增加 '+num(v.upstream)+' 万元，全链净额不变。':'现有输入不足以断定全链税额是否变化。',
      '本模型没算所得税、即征即退或既有留抵；可抵比例只指当期，不说明余款永远不可抵。']}],
      scenario:v,scenario_inputs:values,sources:sourceRows(['V1','V2'],asOf,jurisdiction),
      suggestions:['其他条件不变，如果本期可抵比例改成 50% 呢？','如果其他条件不变，未税销售增加 200 万元呢？']};
  }
  if(proposal?.missing){
    const required=proposal.missing.filter(k=>k!=='salesDelta').map(k=>fieldLabels[k]);
    return {...base,status:'needs_inputs',sections:[{title:'还缺这些条件',answer:'要完成这次试算，请补：'+required.join('、')+'。',details:['可以展开“填写试算参数”补全。没有提供的数字不会自动套用默认算例。']}],
      scenario_partial:proposal.partial,missing_fields:proposal.missing,sources:sourceRows(['V1','V2'],asOf,jurisdiction)};
  }
  const past=(body.history||[]).at(-1)?.normalize('NFKC').toLowerCase()||'';
  const ranked=corpus.map(d=>{let s=keywords(d,q);return {d,score:s>0&&model?.topics.includes(d.id)?s+2:s};}).sort((a,b)=>b.score-a.score);
  const shortFollow=q.length<=27&&/那|如果|上述|一半|怎么办|呢|再|这个|仍|还/.test(q);
  const pastBest=shortFollow&&past?corpus.map(d=>({d,score:keywords(d,past)})).sort((a,b)=>b.score-a.score)[0]:null;
  if(asOf>(industryOnly||datedEvidence||supplementTopic?researchSnapshot:snapshot)||asOf<'2026-01-01')return {...base,status:'needs_verification',sections:[{title:'需要核验该日期的政策',answer:'提问涉及 '+asOf+'，本库主要覆盖 2026 年口径，不能判断该日期适用的规则。',details:['可先打开相关原文，核对生效和废止日期，或询问 2026 年框架。']}],sources:sourceRows(ranked[0]?.score?ranked[0].d.sourceIds:[],asOf,jurisdiction),suggestions:examples};
  if(!['全国','上海'].includes(jurisdiction)&&/当前|现在|最新|申报|补贴|算力券|落户/.test(q))return {...base,status:'needs_verification',sections:[{title:'地方规则未核验',answer:'本库不能确认 '+jurisdiction+' 的当前补贴、申请日期或资格。',details:['从当地财税或工信部门的最新通知核对批次和主管机关；不能用上海案例替代。']}],sources:[],suggestions:examples};
  if(/最新|现在还|今天|当前正在|还能申报|开放申请|最近.*(政策|公告)/.test(q)&&!q.includes('上海')&&!supplementTopic&&!datedEvidence&&!industryOnly)return {...base,status:'needs_verification',sections:[{title:'尚未验证实时政策',answer:'我可以说明库内政策框架，但不能确认最新变化、申报窗口或政策是否仍开放。',details:['请用证据原文链接核对最新有效公告。']}],sources:sourceRows(ranked[0]?.score?ranked[0].d.sourceIds:[],asOf,jurisdiction),suggestions:examples};
  const concrete=/\d+(?:\.\d+)?\s*(?:亿|万)元/.test(q);
  const wantsCalc=/算一下|怎么算|算出|多少|能少交|变成|税负/.test(q);
  if(concrete&&wantsCalc&&q.includes('算力')&&!/200\s*万元/.test(q)) {
    return {...base,status:'needs_inputs',sections:[{title:'需要确认几项数值',answer:'仅有算力价款，不能推出应纳税额。还要核不含税销售额、销项税率、其他进项、算力税率和当期可抵比例。',details:['可以去“税负测算”填写这些假设；我不会把标准 200 万元案例冒充你的测算。']}],sources:sourceRows(['V1','V2','V5'],asOf,jurisdiction),suggestions:['算力发票如何判断能否抵扣？']};
  }
  let picks=ranked.filter((x,i)=>x.score>=3&&(i===0||x.score>=Math.max(4,ranked[0].score*.60))).slice(0,3).map(x=>x.d);
  const exact=corpus.find(x=>x.title.toLowerCase()===q);
  if(exact)picks=[exact];
  if(/小型微利|小微企业所得税/.test(q)&&!/增值税|小规模/.test(q))picks=[byId.get('small-company')];
  if(/小规模纳税人|小规模增值税/.test(q)&&!/企业所得税/.test(q))picks=[byId.get('small-vat')];
  if(shortFollow&&pastBest?.score>=3&&picks.length===0)picks=[pastBest.d];
  if(q.includes('一半')&&(q.includes('抵扣')||past.includes('算力')))picks=[byId.get('input')];
  if(q.includes('上海')&&/券|补贴|申报/.test(q))picks=[byId.get('shanghai'),...picks.filter(x=>x.id!=='shanghai'&&x.id!=='life').slice(0,1)];
  if(/区别|分别|对比|不同/.test(q)&&q.includes('留抵')&&q.includes('即征即退'))picks=[byId.get('product'),byId.get('credit')];
  if(picks.length===0&&model&&/怎么判断|怎么处理|核对什么|税务注意|重点是什么|举例/.test(q))return {...base,status:'needs_inputs',sections:[{title:model.name,answer:model.overview,details:model.checklist}],sources:sourceRows(model.refs,asOf,jurisdiction),suggestions:model.questions};
  if(picks.length===0)return {...base,status:'out_of_scope',sections:[{title:'暂没有足够依据',answer:'我没有在软件行业财税知识库里找到足够相关的依据，不能给这个问题编结论。',details:['可换成具体的交易、税种、地区或研究问题。如果是跟进上一题，补上“算力”“研发”或“并购”等关键词。']}],sources:[],suggestions:examples};
  const parts=splitQuestion(q);
  const pending=[];
  if(parts.length>1){
    const routed=[];
    for(const part of parts){
      const rankedPart=corpus.map(d=>({d,score:keywords(d,part)})).sort((a,b)=>b.score-a.score);
      if(rankedPart[0]?.score>=3)routed.push(rankedPart[0].d);
      else pending.push(part);
    }
    if(routed.length)picks=[...new Set([...routed,...picks])].slice(0,3);
  }
  const missingCitations=picks.filter(x=>!x.sourceIds.length||x.sourceIds.some(id=>!Object.hasOwn(sources,id)));
  picks=picks.filter(x=>!missingCitations.includes(x));
  if(!picks.length)return {...base,status:'needs_verification',sections:[{title:'引用未通过校验',answer:'没有足够的可追溯来源，不给出判断。',details:[]}],sources:[],suggestions:examples};
  const usedSkills=[...new Set(picks.map(d=>skillOf(d.id)).filter(Boolean))].map(({id,name})=>({id,name}));
  let sourcesFound=sourceRows(picks.flatMap(x=>x.sourceIds),asOf,jurisdiction);
  const ids=new Set(sourcesFound.map(s=>s.id));
  const relatedReading=sourceRows(Object.values(sources).filter(s=>isShuiwu(s)&&s.related?.some(id=>ids.has(id))&&s.date<=asOf).map(s=>s.id),asOf,jurisdiction);
  const unavailable=sourcesFound.some(s=>['地区不适用','尚未生效','已到期','该日尚未发文','超出证据快照'].includes(s.status));
  const needsLive=picks.some(x=>x.id==='shanghai')&&/现在|还能|最新|今天|开放/.test(q);
  return {...base,status:(unavailable||needsLive||pending.length||missingCitations.length)?'needs_verification':'answered',
    routing:{skills:usedSkills,subquestion_count:Math.max(parts.length,1),coverage:pending.length?'partial':'matched',reference_check:'passed'},sections:[...picks.map(x=>({
      title:x.title,answer:unavailable&&!['new-vat-form','new-reconsider','policy-updates','tax-dispute'].includes(x.id)?'以下为资料快照中的框架或案例，不能作为所问时点/属地的规则：'+x.lead:x.lead,
      details:x.points,source_ids:x.sourceIds})),...(pending.length?[{title:'有部分问题尚无依据',answer:'下面这些问题没有找到足够相关的来源，不给出推断。',details:pending}]:[])],
    sources:sourcesFound,related_reading:relatedReading,suggestions:[...new Set(picks.flatMap(x=>x.suggestions))].slice(0,3)};
}

export function knowledgeCatalog(){return corpus.map(d=>({id:d.id, title:d.title, keywords:d.keys, lead:d.lead, sources:d.sourceIds, category:skillOf(d.id)?.name||'专题证据与实务'}));}
export function knowledgeCounts(){return {topics:corpus.length,sources:Object.keys(sources).length,policies:Object.keys(policies).length,periods:industryRows.length,observations:industryRows.reduce((n,r)=>n+r.slice(3).filter(v=>typeof v==='number').length,0)};}
