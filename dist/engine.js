import data from './data.js';
export const {sector, sources, policies, gates, queries} = data;
export const example = "软件企业用外购算力替代部分用工，会怎样改变企业和供应链的增值税负担？";
export const snapshot = sector.verified_through;
export const isShuiwu = s => s?.kind?.startsWith('shui5_') || false;
export const sourceType = s => ({official:'官方文件或资料',official_guidance:'官方办税解读',shui5_index:'税屋 · 历史汇编',shui5_reprint:'税屋 · 文件转载',shui5_analysis:'税屋 · 实务解读'})[s?.kind] || '行业与研究参考';
export function searchSources(query='',type='all') {
 const term=query.trim().toLowerCase().normalize('NFKC');
 const ids=Object.keys(sources).filter(id=>{
  const s=sources[id], shui=isShuiwu(s), official=s.kind==='official'||s.kind==='official_guidance';
  if(type==='shuiwu'&&!shui||type==='official'&&!official||type==='research'&&(shui||official))return false;
  const hay=[id,s.title,s.publisher,...(s.tags||[]),sourceType(s),s.usage,policies[id]?.summary].filter(Boolean).join(' ').toLowerCase().normalize('NFKC');
  return !term||term.split(/\s+/).every(k=>hay.includes(k));
 });
 return ids.sort((a,b)=>Number(isShuiwu(sources[a]))-Number(isShuiwu(sources[b]))||Number(Boolean(sources[b].date))-Number(Boolean(sources[a].date)));
}
export const statusLabel = {unknown:'待核验',verified:'我已核验',failed:'未通过'};
export const labels = {data:'核心数据',identification:'识别策略',deadline_ethics:'时限和数据授权',novelty:'文献查新'};
export function create(question, track, jurisdiction, asOf) {
  question=question.trim(); jurisdiction=jurisdiction.trim();
  if (!question || question.length>800 || !Object.hasOwn(sector.tracks,track) || !jurisdiction || jurisdiction.length>60 || !/^\d{4}-\d\d-\d\d$/.test(asOf)) throw Error('请填写研究问题、赛道、地区和日期。');
  return {schema:1, question, track, jurisdiction, asOf, gate:0, revision:0, complete:false, chosen:[], checks:{}, audit:[], supplements:{}, customTopics:[]};
}
export function policyState(p,state) {
  if (p.area!=='全国' && p.area!==state.jurisdiction) return '地区不适用';
  if (p.announced_or_issued && state.asOf<p.announced_or_issued && p.checked_through) return '该日尚未发文';
  if (p.effective_from && state.asOf<p.effective_from) return '尚未生效';
  if (p.effective_to && state.asOf>p.effective_to) return '已到期';
  if (state.asOf>(p.checked_through||snapshot)) return '超出证据快照';
  if (p.announced_or_issued && state.asOf<p.announced_or_issued) return '该日尚未发文';
  if (!p.effective_from) return '背景或历史批次';
  return '快照内，仍需核对资格';
}
export function topicPool(project) {
  const w=Object.values(sector.score_weights);
  const supplied=sector.topics.filter(t=>t.tracks.includes(project.track)).map(t=>({...t,
    score:Math.round(200*t.scores.reduce((s,v,i)=>s+v*w[i],0))/10,
    relevance:[t.type,...t.variables,...t.outcomes].filter(x=>project.question.includes(x)).length
  })).sort((a,b)=>b.relevance-a.relevance||b.score-a.score||a.id.localeCompare(b.id));
  return [...supplied,...(project.customTopics||[])];
}
export function supplement(state,text) {
  if(!state||!Number.isInteger(state.gate))throw Error('未找到当前关口。');
  const value=String(text??'').trim();
  if(value.length>1800)throw Error('每个关口的补充不超过 1800 字。');
  return {...state,supplements:{...(state.supplements||{}),[state.gate]:value}};
}
export function back(state) {
  if(!state || (!state.complete&&state.gate===0))throw Error('已经是第一关。');
  const gate=state.complete?7:state.gate-1;
  return {...state,gate,complete:false,revision:state.revision+1,
    audit:[...state.audit,{gate,action:'return',at:new Date().toISOString()}]};
}
export function addTopic(state,title,context) {
  if(!state||state.complete||state.gate!==5)throw Error('只能在选题池补充自己的选题。');
  title=String(title??'').trim();context=String(context??'').trim();
  if(title.length<2||title.length>100||context.length>600)throw Error('题目需 2–100 字，研究设想不超过 600 字。');
  const old=state.customTopics||[];
  if(old.length>=10)throw Error('最多保留 10 个自拟选题。');
  if(topicPool(state).some(x=>x.title===title))throw Error('这个题目已经在选题池里。');
  const topic={id:'U'+(old.length+1),title,custom:true,type:'用户自拟',refs:[],
    unit:'由研究者在后续关口界定',mechanism:context||'待补充可检验机制',
    shock:'待核对制度变化、处理组和对照组',method:'优先核实数据；有可信对照后再选择识别方法',
    variables:['待确认数据来源、覆盖期与授权'],outcomes:['待定义可观察的指标'],
    risks:['用户自拟；没有自动评分、验证或预设来源']};
  return {...state,customTopics:[...old,topic]};
}
export function review(checks={}) {
  const vals=Object.keys(labels).map(k=>checks[k]||'unknown');
  return vals.includes('failed')?'未通过，排除':vals.includes('unknown')?'仅探索，待核验':'用户已确认，非系统独立验证';
}
export function confirm(state,input={}) {
  if (!state || state.complete || state.gate!==input.gate) throw Error('当前关口已变化，请刷新。');
  const next=structuredClone(state);
  if (state.gate===5) {
    const ids=input.selected||[], allowed=topicPool(state).map(t=>t.id);
    const mode=input.mode==='single'?'single':input.mode==='multiple'?'multiple':ids.length>1?'multiple':'single';
    const max=mode==='single'?1:3;
    if (!ids.length||ids.length>max||new Set(ids).size!==ids.length||ids.some(v=>!allowed.includes(v))) throw Error(mode==='single'?'单选模式请选择 1 个课题。':'多选模式请选择 1 至 3 个课题。');
    next.chosen=ids;next.selectionMode=mode;next.selectionDraft=ids;
    next.checks=Object.fromEntries(Object.entries(next.checks||{}).filter(([id])=>ids.includes(id)));
    next.checkDrafts=Object.fromEntries(Object.entries(next.checkDrafts||{}).filter(([id])=>ids.includes(id)));
  }
  if (state.gate===6) {
    next.checks={};
    for (const id of state.chosen) {
      const v=input.checks?.[id];
      if (!v || Object.keys(labels).some(k=>!Object.hasOwn(statusLabel,v[k]))) throw Error('请填写四项核查状态，不确定时保留待核验。');
      if (Object.keys(labels).some(k=>v[k]==='verified') && String(v.note||'').trim().length<10) throw Error('若选“我已核验”，请填至少 10 个字说明依据。');
      next.checks[id]=v;
    }
  }
  if(state.gate===6)next.checkDrafts=next.checks;
  next.revision++;
  next.audit.push({gate:state.gate,action:'confirm',at:new Date().toISOString()});
  if(state.gate===7)next.complete=true;else next.gate++;
  return next;
}
export function plans(state) {
  const byId=new Map(topicPool(state).map(t=>[t.id,t]));
  return state.chosen.filter(id=>byId.has(id)).map(id=>({...byId.get(id),result:review(state.checks?.[id])}));
}
export function calculate({sales,wages,other,output,compute,rate,share,salesDelta}) {
  const values=[sales,wages,other,output,compute,rate,share,salesDelta];
  if(values.some(x=>typeof x!=='number'||!Number.isFinite(x)||Math.abs(x)>1e9)||values.slice(0,7).some(x=>x<0)||sales+salesDelta<0||[output,rate,share].some(x=>x>100)||compute>wages) throw Error('请输入有效数字；百分比为 0–100，等额替代金额不得超过原工资。');
  const credit=compute*rate/100*share/100;
  const b=sales*output/100-other,a=(sales+salesDelta)*output/100-other-credit;
  return {base:Math.max(0,b),alt:Math.max(0,a),delta:Math.max(0,a)-Math.max(0,b),credit,
    retainedBefore:Math.max(0,-b),retainedAfter:Math.max(0,-a),
    upstream:salesDelta===0&&share===100&&b>=0&&a>=0?credit:null};
}
const safe=s=>String(s).replace(/[&<>\r\n]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\r':' ','\n':' '}[c]));
export function toMarkdown(state) {
  if (!state?.complete) throw Error('请先完成最终确认。');
  const ids=new Set(), txt=['# 软件行业财税研究设计','','问题：'+safe(state.question),
    '范围：'+safe(state.jurisdiction)+'；研究日期：'+state.asOf+'；来源快照：'+snapshot+'。',''];
  if(state.asOf>snapshot)txt.push('⚠ 研究日期超出证据快照，不能由此认定届时最新规则。','');
  for(const t of plans(state)){
    txt.push('## '+safe(t.title),'- 可行性：'+t.result);
    if(t.custom)txt.push('- 选题来源：用户自拟，未由系统评分或验证。');
    if(t.result.startsWith('未通过'))continue;
    txt.push('- 拟研究机制：'+safe(t.mechanism),'- 分析单位：'+t.unit,
      '- 制度或事件：'+t.shock,'- 识别策略：'+t.method,'- 数据：'+t.variables.join('；'),
      '- 结果变量：'+t.outcomes.join('；'),'- 风险：'+t.risks.join('；'));
    const c=state.checks[t.id]||{};
    txt.push('- 核查 '+Object.keys(labels).map(k=>labels[k]+'：'+statusLabel[c[k]||'unknown']).join('；'));
    if(c.note)txt.push('- 人工记录：'+safe(c.note));
    txt.push('');t.refs.forEach(x=>ids.add(x));
  }
  const additions=Object.entries(state.supplements||{}).filter(([g,content])=>gates[Number(g)]&&content);
  if(additions.length){txt.push('## 各关口的用户补充','','以下为用户提供的笔记，未经系统核验。');
    for(const [g,v] of additions)txt.push('- G'+g+' '+gates[Number(g)][0]+'：'+safe(v));
    txt.push('');}
  txt.push('## 来源','');
  for(const id of ids)txt.push('- ['+sources[id].title+']('+sources[id].url+')');
  txt.push('','仅供研究和情景演算。未知信息不作政策资格、创新效果或因果结论。');
  return txt.join('\n')+'\n';
}
