import {knowledgeCatalog,knowledgeCounts,industryRows} from './local-answer.js';
import {sources,policies,sourceType,policyState,isShuiwu,snapshot} from './engine.js';
const all=knowledgeCatalog(), counts=knowledgeCounts();
const updated='2026-12-24';
const fmt=n=>new Intl.NumberFormat('zh-CN',{maximumFractionDigits:2}).format(n);
const csvValue=x=>'"'+String(x??'').replaceAll('"','""')+'"';
const csv=rows=>'\uFEFF'+rows.map(r=>r.map(csvValue).join(',')).join('\r\n')+'\r\n';
const dataColumns=['年份','累计月数','来源编号','收入（亿元）','收入同比（%）','利润（亿元）','利润同比（%）','出口（亿美元）','出口同比（%）','软件产品收入占比（%）','软件产品收入增速（%）','信息技术服务收入占比（%）','信息技术服务收入增速（%）','云计算大数据占信息服务比重（%）','云计算大数据增速（%）','基础软件增速（%）','工业软件增速（%）','集成电路设计增速（%）','电商平台技术服务增速（%）','信息安全增速（%）','嵌入式软件增速（%）','东部收入占比（%）','发布日期','原文链接'];
const period=r=>r[1]===12?r[0]+'全年':r[0]+'年1—'+r[1]+'月';
const metrics=[
 [3,'软件业务收入','亿元'],[4,'收入同比','%'],[5,'利润总额','亿元'],[6,'利润同比','%'],[7,'软件业务出口','亿美元'],[8,'出口同比','%'],[9,'软件产品收入占比','%'],[10,'软件产品收入同比','%'],[11,'信息技术服务占比','%'],[12,'信息技术服务同比','%'],[13,'云计算大数据占信息服务比重','%'],[14,'云计算大数据同比','%'],[15,'基础软件产品同比','%'],[16,'工业软件产品同比','%'],[17,'集成电路设计同比','%'],[18,'电商平台技术服务同比','%'],[19,'信息安全同比','%'],[20,'嵌入式系统软件同比','%'],[21,'东部地区收入占比','%']
];
let selected=new Set();
export function makeDataDesk(ui){
 const {el,p,button,field,dl}=ui;
 const pick=el('select',{},el('option',{value:'annual'},'2021—2025 年度'),el('option',{value:'monthly',selected:true},'2026年累计月度'));
 const metric=el('select',{},metrics.map(([i,label,unit])=>el('option',{value:i},label+'（'+unit+'）')));
 metric.value='4';
 const out=el('div',{class:'stack'}), table=el('div',{class:'table-wrap'});
 function draw(){
  const rows=industryRows.filter(r=>pick.value==='annual'?r[1]===12:r[0]===2026);
  const [ix,label,unit]=metrics.find(m=>m[0]===Number(metric.value));const data=rows.filter(r=>r[ix]!==null);const max=Math.max(...data.map(r=>Math.abs(r[ix])),1);
  out.replaceChildren(el('div',{class:'chart-title'},el('strong',{},label),p('各期公开值 · '+unit,'hint')),el('div',{class:'industry-chart',role:'img','aria-label':label+'图表，详细数据见下方表格'},data.map(r=>el('div',{class:'chart-row'},el('span',{class:'chart-label'},period(r)),el('div',{class:'chart-track'},el('progress',{max,value:Math.abs(r[ix]),class:r[ix]<0?'negative':'',title:fmt(r[ix])+' '+unit})),el('b',{},fmt(r[ix])+' '+unit)))),p('同比为原发布机构的可比同比；原始金额可能因样本或修订变化而不同。2026各期为累计，不是单月。','hint'));
  const head=['统计期','选中指标','业务收入（亿元）','收入同比','利润（亿元）','利润同比','出口（亿美元）','原文'];
  table.replaceChildren(el('table',{class:'data-table industry-table'},el('thead',{},el('tr',{},head.map(x=>el('th',{scope:'col'},x)))),el('tbody',{},rows.map(r=>el('tr',{},el('th',{scope:'row'},period(r)),el('td',{class:'selected-metric'},r[ix]===null?'未公布':fmt(r[ix])+' '+unit),el('td',{},fmt(r[3])),el('td',{},r[4]+'%'),el('td',{},fmt(r[5])),el('td',{},r[6]+'%'),el('td',{},r[7]),el('td',{},el('a',{href:sources[r[2]].url,target:'_blank',rel:'noopener noreferrer'},r[2])))))));
 }
 pick.addEventListener('change',draw);metric.addEventListener('change',draw);
 const stat=(label,val,detail)=>el('div',{class:'kb-stat'},el('span',{},label),el('strong',{},val),el('small',{},detail));
 const s=el('section',{class:'stack desk'},el('div',{class:'desk-head'},el('div',{},el('div',{class:'kicker'},'INDUSTRY INTELLIGENCE'),el('h2',{},'软件产业数据'),p('14个统计期 · 19项指标 · '+counts.observations+'个官方统计值','lead')),button('下载全量 CSV',()=>dl('软件产业统计_2021-2026.csv',csv([dataColumns,...industryRows.map(r=>[...r,sources[r[2]].date,sources[r[2]].url])]),'text/csv;charset=utf-8'),'primary')),
 el('div',{class:'kb-stats'},stat('软件业务收入','13.24万亿','2026年1—10月 · +8.1%'),stat('行业利润总额','1.48万亿','2026年1—10月 · +0.9%'),stat('软件业务出口','585.2亿美元','2026年1—10月 · +12.4%'),stat('信息技术服务占比','69.4%','2026年1—10月 · 全行业')),
 el('section',{class:'card stack'},el('div',{class:'cols'},field('观察周期',pick),field('选择指标',metric)),out,table,el('div',{class:'data-caption'},'来源：工信部历期软件业运行报告。2026-11-30发布的前10月报告为本库最新已核实记录。')),
 el('div',{class:'kb-duo'},el('section',{class:'card stack'},el('h3',{},'增加值 vs. 业务收入'),p('国家统计局：2026年前三季度信息传输、软件和信息技术服务业增加值58,522亿元，实际同比10.4%。收入与增加值口径不同，不能相加。'),el('a',{href:sources.NBS26.url,target:'_blank',rel:'noopener noreferrer'},'查看统计局 GDP 核算')),
 el('section',{class:'card stack'},el('h3',{},'工资与创新投入'),p('2025年信息传输、软件和信息技术服务业非私营平均工资24.8752万元；私营12.8166万元。全社会研发经费3.92882万亿元。不是软件业单独研发总额。'),el('div',{class:'actions'},el('a',{href:sources.WAGE25.url,target:'_blank',rel:'noopener noreferrer'},'工资统计'),el('a',{href:sources.D6.url,target:'_blank',rel:'noopener noreferrer'},'研发统计')))));
 draw();return s;
}
export function makeKnowledgeDesk(ui){
 const {el,p,button,field,dl,ask,save}=ui;
 const filter=el('select',{},el('option',{value:'all'},'全部专题'),...Array.from(new Set(all.map(t=>t.category))).sort().map(x=>el('option',{value:x},x)));
 const search=el('input',{type:'search',placeholder:'搜索：工资、ARR、税务复议、SaaS、软件行业…',maxlength:100});
 const out=el('div',{class:'kb-cards'}), count=p('','hint'), compare=el('section',{class:'card stack'});
 function drawCompare(){
   const list=[...selected].filter(id=>sources[id]);compare.replaceChildren(el('div',{class:'desk-head'},el('div',{},el('h3',{},'证据对照台'),p('选取最多6个不同来源，对照摘要、发表时间及原文；不是全文自动生成。','hint')),button('清空选择',()=>{selected.clear();draw();},'quiet')),list.length?el('div',{class:'compare-grid'},list.map(id=>{const x=sources[id];return el('article',{class:'tile stack'},el('div',{class:'evidence-line'},el('span',{class:'chip'},id),el('span',{class:'chip'},sourceType(x))),el('h3',{},el('a',{href:x.url,target:'_blank',rel:'noopener noreferrer'},x.title)),p(policies[id]?.summary||x.usage,'hint'),p('发文 '+(x.date||'见原文')+' · 核查 '+(x.checked_through||'见原文'),'hint'),policies[id]?p('生效 '+(policies[id].effective_from||'见原文')+' · '+policyState(policies[id],{asOf:updated,jurisdiction:'全国'}),'hint'):null,button('移除',()=>{selected.delete(id);draw();},'quiet'));})):p('选择下面任一知识卡的证据，即可在这里并排对照。','notice'),
   list.length?el('div',{class:'actions'},button('导出证据 Markdown',()=>dl('证据对照.md','# 证据对照\n\n'+list.map(id=>{const x=sources[id];return '## '+x.title+'\n- 核查：'+(x.checked_through||'见原文')+'\n- '+x.usage+'\n- '+x.url+'\n';}).join('\n'),'text/markdown;charset=utf-8'),'primary'),button('保存至研究笔记',()=>{save({kind:'source',title:'证据对照 · '+list.length+'项',sections:list.map(id=>sources[id].title+'：'+sources[id].usage),sources:list.map(id=>sources[id])});},'quiet')):document.createDocumentFragment());
 }
 function draw(){const q=search.value.trim().toLowerCase().normalize('NFKC');
  const rows=all.filter(t=>(filter.value==='all'||t.category===filter.value)&&(!q||[t.title,...t.keywords,t.lead,...t.sources.map(id=>sources[id]?.title)].join(' ').toLowerCase().normalize('NFKC').includes(q)));
  count.textContent='显示 '+rows.length+' / '+all.length+' 个问答主题，可直接打开原始证据。';
  out.replaceChildren(...(rows.length?rows.map(t=>el('article',{class:'kb-card'},el('span',{class:'kb-tag'},t.category),el('h3',{},t.title),p(t.lead,'kb-lead'),el('details',{class:'kb-ref'},el('summary',{},t.sources.length+' 个关联来源 · 点击展开'),el('div',{class:'kb-ref-list'},t.sources.map(id=>el('label',{class:'ref-choice'},el('input',{type:'checkbox',checked:selected.has(id),onchange:e=>{if(e.target.checked){if(selected.size>=6){e.target.checked=false;return;}selected.add(id);}else selected.delete(id);drawCompare();},'aria-label':'加入证据对照 '+id}),el('a',{href:sources[id].url,target:'_blank',rel:'noopener noreferrer'},id+' '+sources[id].title))))),el('div',{class:'actions'},button('按该主题提问',()=>ask(t.title),'primary')))): [p('没有匹配专题。可使用更短的关键词，或进入自由提问。','notice')]));
  drawCompare();
 }
 search.addEventListener('input',draw);filter.addEventListener('change',draw);
 const s=el('section',{class:'stack desk'},el('div',{class:'desk-head'},el('div',{},el('div',{class:'kicker'},'KNOWLEDGE ATLAS'),el('h2',{},'软件财税专题知识库'),p('按专题浏览、验证证据、比较不同来源。每个专题都可以直接进入问答。','lead')),button('打开自由提问',()=>ask(''),'primary')),el('div',{class:'kb-stats'},...[[counts.topics,'问答专题'],[counts.sources,'来源记录'],[counts.policies,'政策条目'],[counts.observations,'统计指标值']].map(([n,label])=>el('div',{class:'kb-stat compact'},el('span',{},label),el('strong',{},n),el('small',{},'可追溯本地快照')))),el('section',{class:'card stack'},el('div',{class:'cols'},field('检索知识卡',search),field('主题分类',filter)),count),compare,out);
 draw();return s;
}
