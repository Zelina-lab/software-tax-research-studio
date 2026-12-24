import {makeDataDesk,makeKnowledgeDesk} from './knowledge-workbench.js';
import {chainModel,rdModel,productModel,demandModel,staffingModel,ledgerTemplates,toCsv,publicCases} from './research-lab.js';
import {businessModels} from './business.js';
import {sector,sources,policies,gates,queries,labels,statusLabel,example,snapshot,create,policyState,topicPool,plans,review,confirm,back,supplement,addTopic,calculate,toMarkdown,sourceType,isShuiwu,searchSources} from './engine.js';
import {makeQna} from './qna.js';
import {names as noteNames,loadNotes,saveNote,deleteNote,downloadNotes,noteMetrics,compareNotes,fmt} from './notes.js';
const KEY='software-tax-studio-v1';
const root=document.querySelector('#view');
let state=null,tab='ask',askDraft=null,businessFocus='saas';
try {const s=JSON.parse(localStorage.getItem(KEY)||'null'); if(s?.schema===1&&Object.hasOwn(sector.tracks,s.track)&&Number.isInteger(s.gate)&&s.gate>=0&&s.gate<=7)state=s;}catch{}
function el(tag,attrs={},...children){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==='class')n.className=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else if(v!==false&&v!==null&&v!==undefined)n.setAttribute(k,v===true?'':v);}for(const c of children.flat(Infinity)){if(c!==null&&c!==undefined&&c!==false)n.append(c instanceof Node?c:document.createTextNode(String(c)));}return n;}
const p=(t,c)=>el('p',{class:c},t), heading=(t,id)=>el('h2',{id,tabindex:'-1'},t);
const button=(label,fn,type='normal')=>el('button',{class:'btn '+type,type:'button',onclick:fn},label);
const field=(t,b)=>el('label',{class:'field'},t,b);
const card=(...v)=>el('div',{class:'tile'},...v);
const chip=(t,c='')=>el('span',{class:'chip '+c},t);
const option=(v,t)=>el('option',{value:v},t);
const format=n=>new Intl.NumberFormat('zh-CN',{maximumFractionDigits:4}).format(n);
const act=t=>document.querySelector('#announce').textContent=t;
function flash(e,t){e.textContent=t;act(t);}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{document.querySelector('#storage-note').textContent='浏览器暂不能保存进度';}}
const viewLabels={knowledge:'专题知识库',industry:'产业数据',ask:'自由提问',workflow:'研究流程',notes:'研究笔记',business:'软件业务',evidence:'政策法规',calc:'税负测算',lab:'研究实验室'};
function selectTab(name,initialNoteType='all'){tab=name;document.querySelector('#main').dataset.view=tab;document.querySelector('#view-name').textContent=viewLabels[tab];
 for(const b of document.querySelectorAll('.workspace-nav [data-tab]')){if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}render(name==='notes'&&initialNoteType==='source',initialNoteType);window.scrollTo({top:0,behavior:'instant'});}
const collapse=document.querySelector('#collapse-nav');
collapse.addEventListener('click',()=>{const state=document.querySelector('#platform').classList.toggle('collapsed');collapse.setAttribute('aria-expanded',String(!state));collapse.title=state?'展开侧栏':'收起侧栏';collapse.querySelector('.nav-text').textContent=collapse.title;});
for(const b of document.querySelectorAll('[data-tab]'))b.addEventListener('click',()=>selectTab(b.dataset.tab));
function sourceLink(id){const s=sources[id];return s?el('a',{href:s.url,target:'_blank',rel:'noopener noreferrer'},s.title):null;}
function links(ids){return el('div',{class:'evidence-line'},ids.map(id=>el('a',{href:sources[id]?.url,target:'_blank',rel:'noopener noreferrer'},id+' 原文')));}
function title(titleText,sub){return [heading(titleText,'panel-title'),p(sub,'lead')];}
function sidebar(){
  return el('aside',{class:'card side'},el('h2',{},'八个研究关口'),el('ol',{class:'steps'},gates.map(([name],i)=>el('li',{class:state?.complete||i<(state?.gate??0)?'done':i===(state?.gate??0)?'current':'','aria-current':!state?.complete&&i===(state?.gate??0)?'step':null},el('span',{class:'stepcode'},'G'+i),name))),p('已确认的进度只保存在当前浏览器，不会同步到其他访问者或设备。'));
}
function start(parent){
  const area=el('textarea',{maxlength:800,required:true,placeholder:'例如：外购算力如何影响 SaaS 企业与供应链上的增值税实缴？'});
  const tr=el('select',{},Object.entries(sector.tracks).map(([k,v])=>option(k,v.label)));
  const region=el('input',{value:'全国',required:true,maxlength:60}), date=el('input',{type:'date',required:true,value:snapshot});
  const err=p('','error'), f=el('form',{class:'stack'},field('你的研究问题',area),el('div',{class:'cols'},field('选择研究赛道',tr),field('研究地区',region),field('政策核查日期',date)),err,
    el('div',{class:'actions'},el('button',{type:'submit',class:'btn primary'},'开始研究'),button('填入算力替代示例',()=>{area.value=example;tr.value='saas';area.focus();})));
  f.addEventListener('submit',e=>{e.preventDefault();try{state=create(area.value,tr.value,region.value,date.value);persist();render(true);}catch(e){flash(err,e.message);}});
  parent.append(...title('新建一个研究课题','输入你的问题，或一键填入已经跑过的算力替代用工案例。'),f);
}
function showPolicies(list,s){
  if(!list.length)return p('没有匹配的来源。试试“算力”“增值税”“研发”或来源编号。','notice');
  return el('div',{class:'tile-list'},list.map(id=>{
    const src=sources[id],pol=policies[id];
    const feedback=p('','hint');feedback.setAttribute('aria-live','polite');
    const mark=button('收藏来源',()=>{try{feedback.textContent=saveNote({kind:'source',sourceKey:id,title:src.title,
      sections:[(pol?.summary||src.usage),'来源类型：'+sourceType(src),'核查日期：'+s.asOf+'；研究地区：'+s.jurisdiction],
      sources:[{...src,status:pol?policyState(pol,s):sourceType(src)}]});}catch(e){feedback.textContent=e.message;}},'quiet');
    return card(el('div',{class:'evidence-line'},chip(id),chip(sourceType(src),isShuiwu(src)?'warn':''),pol?chip(policyState(pol,s),policyState(pol,s).includes('仍需')?'good':'warn'):src.date&&src.date>s.asOf?chip('该日尚未发文','warn'):null),el('div',{class:'evidence-title'},sourceLink(id)),p(pol?.summary||src.usage,'hint'),
     src.publisher||src.date?p([src.publisher,src.date,src.checked_through?'核查 '+src.checked_through:null].filter(Boolean).join(' · '),'hint'):null,
     src.related?.length?el('div',{class:'evidence-line'},'对照官方来源：',...src.related.map(i=>el('a',{href:sources[i].url,target:'_blank',rel:'noopener noreferrer',title:sources[i].title},i))):null,
     pol?p(pol.area+' · '+(pol.effective_from||'生效日需核')+(pol.effective_to?' 至 '+pol.effective_to:''),'hint'):null,el('div',{class:'actions'},mark,feedback));
  }));
}
function panel(parent){
  if(!state)return start(parent);
  const s=state,g=s.gate,track=sector.tracks[s.track];
  parent.append(el('div',{class:'kicker'},s.complete?'研究已完成':'G'+g+' / 7'),...title(s.complete?'你的研究设计已生成':gates[g][0],track.label),p(s.question,'question-pill'));
  if(s.asOf>snapshot)parent.append(p('查询日期超出证据快照。政策引用不能当作届时的现行规定。','notice warn'));
  const err=p('','error');let read=()=>({gate:g});let stash=()=>{};
  const ownText=el('textarea',{maxlength:1800,rows:3,placeholder:'例如：已有一组脱敏合同；需对照独立实施与随产品交付的口径；仍待核对发票。'});
  ownText.value=s.supplements?.[g]||'';
  const feedback=p('','hint');feedback.setAttribute('aria-live','polite');
  function keepSupplement(){
    state=supplement(state,ownText.value);persist();
  }
  ownText.addEventListener('change',()=>{try{keepSupplement();}catch(e){flash(feedback,e.message);}});
  function extraBox(){
    return card(el('h3',{},'我的补充'),p('可补自己的想法、原文出处、数据条件或待核验事项。不会自动当作已核验证据，导出时会单独标注。','hint'),
      field('本关的个人补充',ownText),el('div',{class:'actions'},button('保存补充',()=>{try{keepSupplement();flash(feedback,'已保存到本关。');}catch(e){flash(feedback,e.message);}},'quiet'),feedback));
  }
  function prev(){
    try{keepSupplement();stash();state=back(state);persist();render(true);act('已回到 G'+state.gate+'，填写内容保留。');}catch(e){flash(err,e.message);}
  }
  if(s.complete||g===7){
    for(const t of plans(s)){
      const excluded=t.result.startsWith('未通过');
      parent.append(card(chip(t.result,excluded?'warn':'good'),el('h3',{},t.title),excluded?p('触发可行性否决项，不作为优先课题。'):p('拟检验机制：'+t.mechanism),excluded?null:p('识别策略：'+t.method),excluded?null:p('最小数据：'+t.variables.join('、'),'hint'),links(t.refs)));
    }
    if(s.complete){
      parent.append(p('可把 Markdown 保存到电脑。研究数据或查新仍待核验时，输出只是探索稿。','notice'),el('div',{class:'actions'},
        button('下载研究设计',()=>{const a=el('a',{download:'软件财税研究设计.md',href:URL.createObjectURL(new Blob([toMarkdown(state)],{type:'text/markdown;charset=utf-8'}))});a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);},'primary'),
        button('返回定稿修改',prev),button('打开税负测算',()=>selectTab('calc')),
        button('新建课题',()=>{if(window.confirm('新建会清除本浏览器当前课题的进度。建议先下载已有设计。')){state=null;persist();render(true);}},'quiet')));
      return;
    }
  }
  if(g===0)parent.append(card(el('h3',{},'赛道理由'),p(track.strategic_case),p('地区：'+s.jurisdiction+' · 核查日期：'+s.asOf,'hint')));
  if(g===1){
    const ns=sector.nodes.filter(n=>track.nodes.includes(n.id));const lookup=Object.fromEntries(ns.map(n=>[n.id,n.name]));
    parent.append(el('div',{class:'tile-list'},ns.map(n=>card(chip(n.tier),el('h3',{},n.name),p(n.decision)))),el('details',{},el('summary',{},'查看供应链关系'),el('ul',{},sector.edges.filter(([a,b])=>lookup[a]&&lookup[b]).map(([a,b,c])=>el('li',{},lookup[a]+'—'+c+'—'+lookup[b])))));
  }
  if(g===2)parent.append(p('没有供应商份额、验证或迁移记录之前，不自动打分。','notice warn'),el('div',{class:'tile-list'},sector.nodes.filter(n=>track.nodes.includes(n.id)).map(n=>card(chip('待核验','warn'),el('h3',{},n.name),p('可观察指标：'+n.metrics.join('、'))))));
  if(g===3){
    const ids=Object.keys(policies).filter(id=>policies[id].tracks.includes(s.track)&&(policies[id].area==='全国'||policies[id].area===s.jurisdiction));
    parent.append(p('优先对照官方原文、适用范围及有效期。政策库不是全部现行规定。','notice'),
      showPolicies(ids.sort((a,b)=>(policies[a].effective_from||'9999').localeCompare(policies[b].effective_from||'9999')),s));
  }
  if(g===4)parent.append(el('div',{class:'tile-list'},topicPool(s).map(t=>card(el('h3',{},t.type),p('假说：'+t.mechanism),p('观察：'+t.outcomes.join('、'),'hint'),links(t.refs)))),el('div',{class:'actions'},button('打开税负测算',()=>selectTab('calc'))));
  if(g===5){
    let mode=s.selectionMode||((s.chosen||[]).length>1?'multiple':'single');
    let selected=[...(s.selectionDraft||s.chosen||[])];
    const group=el('fieldset',{class:'selection-modes'},el('legend',{},'选题方式'));
    const list=el('div',{class:'tile-list'});const counter=p('','hint');counter.setAttribute('aria-live','polite');
    const ownTitle=el('input',{minlength:2,maxlength:100,placeholder:'例如：工业软件续保与实施合同的税负比较'});
    const ownIdea=el('textarea',{maxlength:600,rows:2,placeholder:'可补研究对象、数据来源或想验证的机制。'});
    const ownFeedback=p('','hint');ownFeedback.setAttribute('aria-live','polite');
    const showCounter=()=>{counter.textContent='已选 '+selected.length+' 个；'+(mode==='single'?'单选只选 1 个。':'多选最多 3 个。');};
    function saveSelection(){
      state={...state,selectionMode:mode,selectionDraft:[...selected]};persist();
    }
    function redraw(){
      list.replaceChildren(...topicPool(state).map(t=>{
        const x=el('input',{type:mode==='single'?'radio':'checkbox',value:t.id,name:'topic'});x.checked=selected.includes(t.id);
        x.addEventListener('change',()=>{
          if(mode==='single')selected=x.checked?[t.id]:[];
          else if(x.checked){
            if(selected.length>=3){x.checked=false;flash(counter,'多选最多 3 个，请先取消一项。');return;}
            selected=[...selected,t.id];
          }else selected=selected.filter(id=>id!==t.id);
          saveSelection();showCounter();
        });
        return el('label',{class:'tile row'},x,el('div',{},el('h3',{},t.title),t.custom?chip('自拟选题 · 待核验','warn'):chip('系统建议 '+t.score+' / 100'),p(t.custom?t.mechanism:t.method,'hint')));
      }));
      showCounter();
    }
    for(const [key,label] of [['single','单选'],['multiple','多选']]){
      const rr=el('input',{type:'radio',name:'mode',value:key});rr.checked=mode===key;
      rr.addEventListener('change',()=>{if(!rr.checked)return;mode=key;if(mode==='single')selected=selected.slice(0,1);saveSelection();redraw();});
      group.append(el('label',{},rr,label));
    }
    const custom=el('details',{class:'own-topic'},el('summary',{},'添加自己的选题'),
      field('自拟题目',ownTitle),field('研究设想（可留空）',ownIdea),el('div',{class:'actions'},
        button('加入选题池',()=>{try{state=addTopic(state,ownTitle.value,ownIdea.value);
          const id=state.customTopics.at(-1).id;
          if(mode==='single')selected=[id];else if(selected.length<3)selected=[...selected,id];
          ownTitle.value='';ownIdea.value='';saveSelection();redraw();flash(ownFeedback,'已加入选题池。自拟选题不会自动评分或视为已验证。');
        }catch(e){flash(ownFeedback,e.message);}}),ownFeedback));
    parent.append(group,counter,list,custom,
      el('details',{},el('summary',{},'查看查新检索式'),p('只提供检索式，不声称已搜索订阅数据库。','hint'),el('pre',{},'CNKI：'+queries[s.track].CNKI+'\n\nWeb of Science：'+queries[s.track].Web_of_Science)));
    redraw();stash=saveSelection;read=()=>({gate:g,mode,selected});
  }
  if(g===6){
    const fields={};
    for(const t of plans(s)){
      const selec={};const note=el('textarea',{maxlength:800,placeholder:'核验依据，如已获授权的交易凭证、可比组、检索日期或仍待查的信息。'});
      const prevCheck=s.checkDrafts?.[t.id]||s.checks?.[t.id]||{};note.value=prevCheck.note||'';
      parent.append(card(el('h3',{},t.title),el('div',{class:'cols'},Object.entries(labels).map(([k,v])=>{const n=el('select',{},Object.entries(statusLabel).map(([x,y])=>option(x,y)));selec[k]=n;n.value=prevCheck[k]||'unknown';return field(v,n);})),field('人工核查记录（可留空）',note)));
      fields[t.id]={selec,note};
    }
    parent.append(p('未知只出探索稿；任何一项选择“未通过”，该选题会被排除。','notice'));
    read=()=>({gate:g,checks:Object.fromEntries(Object.entries(fields).map(([id,{selec,note}])=>[id,{...Object.fromEntries(Object.entries(selec).map(([k,v])=>[k,v.value])),note:note.value.trim()}]))});
    stash=()=>{state={...state,checkDrafts:read().checks};persist();};
    for(const e of Object.values(fields)){e.note.addEventListener('change',stash);for(const n of Object.values(e.selec))n.addEventListener('change',stash);}

  }
  parent.append(extraBox(),el('section',{class:'gate'},p(gates[g][1]),err,el('div',{class:'actions'},
    g>0?button('返回上一步',prev):null,
    button(g===7?'确认并生成研究设计':'确认并继续',()=>{try{keepSupplement();state=confirm(state,read());persist();render(true);act(state.complete?'研究设计已生成':'已进入 G'+state.gate);}catch(e){flash(err,e.message);}},'primary'))));
}
function evidence(){
  const c=el('section',{class:'card stack'},...title('政策法规','共 '+Object.keys(sources).length+' 项。官方文件用于核对规则，税屋转载及解读用于查线索与看案例；研究参考不作政策依据。资料为本地快照；政策基准2026-12-08，新增法规及行业证据核查至2026-12-24。'));
  const q=el('input',{placeholder:'例如：并购、算力、即征即退、V4',maxlength:200}), type=el('select',{},option('all','全部来源'),option('official','官方文件与办税解读'),option('shuiwu','税屋 · 实务与转载'),option('research','行业与研究参考')),
    stateFilter=el('select',{},option('all','所有状态'),option('new','近期新增（11月起）'),option('upcoming','尚未生效'),option('active','按已知日期已生效（需核验）'),option('expired','已到期或尚未发文')),
    category=el('select',{},option('all','全部类别'),...Array.from(new Set(Object.values(policies).map(x=>x.category))).sort().map(x=>option(x,x))),
    reg=el('input',{value:state?.jurisdiction||'全国',maxlength:60}), day=el('input',{type:'date',value:'2026-12-24'}), out=el('div',{}), count=p('','hint');
  count.setAttribute('role','status');
  const update=()=>{const s={asOf:day.value||'2026-12-24',jurisdiction:reg.value.trim()||'全国'};
    const list=searchSources(q.value,type.value).filter(id=>{const pol=policies[id],src=sources[id],status=pol?policyState(pol,s):'';return (category.value==='all'||pol?.category===category.value)&&(stateFilter.value==='all'||stateFilter.value==='new'&&((pol?.announced_or_issued||src.date||'')>='2026-11-01')||stateFilter.value==='upcoming'&&status==='尚未生效'||stateFilter.value==='active'&&pol?.effective_from&&pol.effective_from<=s.asOf&&(!pol.effective_to||pol.effective_to>=s.asOf)||stateFilter.value==='expired'&&['已到期','该日尚未发文'].includes(status));}).sort((a,b)=>(sources[b].date||policies[b]?.announced_or_issued||'').localeCompare(sources[a].date||policies[a]?.announced_or_issued||''));
    count.textContent='找到 '+list.length+' 项来源。政策记录保留逐条核查日期。'; out.replaceChildren(showPolicies(list,s));};
  const form=el('form',{class:'stack'},el('div',{class:'cols'},field('查找关键词或来源编号',q),field('来源类型',type)),el('div',{class:'cols'},field('地区',reg),field('核查日期',day)),el('div',{class:'cols'},field('生效状态',stateFilter),field('政策类别',category)),el('div',{class:'actions'},el('button',{class:'btn primary',type:'submit'},'查找来源'),button('查看已收藏政策',()=>selectTab('notes','source'))));
  form.addEventListener('submit',e=>{e.preventDefault();update();});for(const node of [type,stateFilter,category,day])node.addEventListener('change',update);q.addEventListener('input',update);update();c.append(el('div',{class:'policy-timeline'},...['P24','P63','P531','P383'].map(id=>{const x=sources[id],pol=policies[id];return el('article',{class:'policy-mini'},chip(pol.effective_from&&pol.effective_from>'2026-12-24'?'尚未生效':'近期发布',pol.effective_from&&pol.effective_from>'2026-12-24'?'warn':'good'),el('strong',{},sourceLink(id)),p('发文 '+x.date+' · '+(pol.effective_from?'生效 '+pol.effective_from:'实施细节见原文'),'hint'));})),form,count,out);return c;
}
let lastCalc=null;
function calc(){
  const c=el('section',{class:'card stack'},...title('企业与供应链税负测算','比较基准和外购算力情景。金额为万元、不含税；默认示例是 200 万元算力替代等额工资。'));
  const defs=[['sales','原不含税销售额',1000],['wages','原工资总额',500],['other','其他可抵扣进项',12],['compute','外购算力净价',200],
    ['output','软件销项税率（%）',6],['rate','算力税率（%）',6],['share','算力进项当期可抵比例（%）',100],['salesDelta','不含税销售增减',0]];
  const vals={};const fields=defs.map(([key,label,value])=>{const v=el('input',{type:'number',step:'any',required:true,value:lastCalc?.[key]??value});vals[key]=v;return field(label,v);});
  const err=p('','error'), out=el('section',{class:'stack','aria-live':'polite'}), f=el('form',{class:'stack'},el('div',{class:'cols'},fields),err,el('div',{class:'actions'},el('button',{class:'btn primary',type:'submit'},'计算税负')));
  const run=()=>{try{const inputs=Object.fromEntries(Object.entries(vals).map(([k,v])=>[k,v.value===''?NaN:Number(v.value)]));const res=calculate(inputs);lastCalc=inputs;err.textContent='';
    const feedback=p('','hint');feedback.setAttribute('aria-live','polite');
    const refs=['V1','V2'].map(id=>({...sources[id],status:'算例的政策背景'}));
    const labels=Object.fromEntries(defs.map(([key,label])=>[key,label]));
    const save=button('保存这组测算',()=>{try{feedback.textContent=saveNote({
      kind:'calc',title:'算力 '+fmt(inputs.compute)+' 万元 · 本期可抵 '+fmt(inputs.share)+'%',
      sections:['输入：'+Object.entries(inputs).map(([k,v])=>labels[k]+' '+fmt(v)).join('；'),
        '基准 '+fmt(res.base)+' 万元；替代后 '+fmt(res.alt)+' 万元；本环节变化 '+fmt(res.delta)+' 万元；新增可抵进项 '+fmt(res.credit)+' 万元。',
        '均为未税口径；不含即征即退、所得税和既有留抵，非申报结论。'],
      sources:refs,metrics:noteMetrics(res,inputs)
    });}catch(e){feedback.textContent=e.message;}},'quiet');
    out.replaceChildren(el('div',{class:'numbers'},[['原应纳增值税',res.base],['替代后应纳增值税',res.alt],['本环节应纳变化',res.delta]].map(([t,v])=>el('div',{class:'num'},el('strong',{},format(v)+' 万元'),el('span',{},t)))),
      p('当期新增算力进项抵扣 '+format(res.credit)+' 万元；期末留抵：'+format(res.retainedBefore)+' → '+format(res.retainedAfter)+' 万元。留抵不等于现金退款。'),
      p(res.upstream!==null?'若是完整国内链条、足额及时抵扣、终端不变且无退款，则上游对应增加 '+format(res.upstream)+' 万元，全链增值税不变。':'当前假设不满足简化全链抵消条件，不推断全链增值税变化。','notice'),el('div',{class:'actions'},save,feedback));
  }catch(e){out.replaceChildren();flash(err,e.message);}};
  f.addEventListener('submit',e=>{e.preventDefault();run();});c.append(f,out,p('模型不含即征即退、既有留抵、所得税和税率分类认定。税率与抵扣比例是输入假设，不代表现行规则自动适用。','hint'));run();return c;
}
function notesView(initialType='all'){
 const c=el('section',{class:'card stack'},...title('研究笔记','主动保存的问答、政策原文和测算只存在当前浏览器。导出 Markdown 后才便于发送或归档。'));
 const list=el('div',{class:'tile-list'}), comp=el('div',{class:'stack'}), summary=p('','hint');summary.setAttribute('aria-live','polite');
 const types=el('select',{},[option('all','全部笔记'),...Object.entries(noteNames).map(([k,v])=>option(k,v))]);
 const search=el('input',{placeholder:'按问题、标题或来源搜索',maxlength:100});
 types.value=initialType;
 function update(){
   const t=search.value.trim().toLowerCase();
   const rows=loadNotes().filter(n=>(types.value==='all'||n.kind===types.value)&&(!t||[n.title,...n.sections,...n.sources.map(s=>s.title)].join(' ').toLowerCase().includes(t)));
   summary.textContent='显示 '+rows.length+' 条笔记';
   list.replaceChildren(...(rows.length?rows.map(n=>card(
     el('div',{class:'evidence-line'},chip(noteNames[n.kind]),p(n.at.slice(0,10),'hint')),
     el('h3',{},n.title),el('details',{},el('summary',{},'查看内容和出处'),
       n.sections.map(x=>p(x,'hint')),n.sources.map(x=>typeof x.url==='string'&&x.url.startsWith('https://')?el('div',{},el('a',{href:x.url,target:'_blank',rel:'noopener noreferrer'},x.title)):null)),
     el('div',{class:'actions'},button('导出这条',()=>downloadNotes([n])),
       button('移除这条',()=>{if(window.confirm('仅移除当前浏览器中的这条笔记。继续吗？')){try{deleteNote(n.id);update();}catch(e){summary.textContent=e.message;}}},'quiet')))
     ):[types.value==='source'&&!t?card(p('当前浏览器还没有收藏的政策。','hint'),button('去政策法规',()=>selectTab('evidence'))):p('还没有匹配的笔记。可在问答结果里点“存入研究笔记”，或在政策法规与测算页面收藏。','notice')]));
   renderCompare(['all','calc'].includes(types.value)?loadNotes().filter(n=>n.kind==='calc'&&n.metrics):[]);
 }
 function renderCompare(cases){
   if(cases.length<2){comp.replaceChildren();return;}
   const opts=()=>cases.map((n,i)=>option(n.id,n.title.slice(0,80)+'（'+(cases.length-i)+'）'));
   const a=el('select',{},opts()),b=el('select',{},opts()),out=el('div',{class:'table-wrap'});
   b.selectedIndex=1;
   const draw=()=>{
     const rows=compareNotes(cases.find(x=>x.id===a.value),cases.find(x=>x.id===b.value));
     out.replaceChildren(!rows?p('请选择两个不同的情景。','hint'):el('table',{class:'data-table'},el('thead',{},el('tr',{},['指标','情景 A','情景 B','差值 B－A'].map(k=>el('th',{scope:'col'},k)))),
       el('tbody',{},rows.map(row=>el('tr',{},el('th',{scope:'row'},row.title+'（'+row.unit+'）'),[row.a,row.b,row.difference].map(v=>el('td',{},v==null?'未记录':fmt(v))))))));
   };
   a.addEventListener('change',draw);b.addEventListener('change',draw);draw();
   comp.replaceChildren(card(el('h3',{},'并排比较两个税负情景'),p('差值按 B 减 A 计算。比较前请核对两个情景使用的销售和抵扣口径。','hint'),
     el('div',{class:'cols'},field('情景 A',a),field('情景 B',b)),out));
 }
 types.addEventListener('change',update);search.addEventListener('input',update);
 c.append(el('div',{class:'cols'},field('筛选类型',types),field('查找已保存内容',search)),
  el('div',{class:'actions'},button('导出全部笔记',()=>{const items=loadNotes();if(items.length)downloadNotes(items);else summary.textContent='没有可导出的笔记。';},'primary'),summary),comp,list);
 update();return c;
}
function renderBusiness() {
 const c=el('section',{class:'card stack'},...title('按软件业务查','不同合同、交付和收入模式，不能套用同一套税务判断。选一个与你手头业务接近的场景。'));
 const picker=el('div',{class:'biz-grid',role:'group','aria-label':'选择软件业务'});
 const pane=el('div',{class:'stack'});
 function refresh(){
    const m=businessModels.find(x=>x.id===businessFocus)||businessModels[0];
    for(const b of picker.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.model===m.id));
    pane.replaceChildren(
      card(chip(m.tag),el('h3',{},m.name),p(m.overview),p('建议收集：'+m.metrics,'hint')),
      card(el('h3',{},'合同与凭证核对清单'),el('ol',{class:'biz-checks'},m.checklist.map(x=>el('li',{},x)))),
      card(el('h3',{},'用这个场景提问'),p('会带上这类软件业务口径，再由你编辑问题。','hint'),el('div',{class:'actions'},m.questions.map((q,i)=>button(q,()=>{askDraft={model:m.id,question:q};selectTab('ask');document.querySelector('.qa-form textarea')?.focus();},i===0?'primary':'normal')))),
      card(el('h3',{},m.caseTitle),p(m.caseText),links([m.caseSource])),
      el('details',{class:'biz-sources'},el('summary',{},'查看政策与披露来源'),el('ul',{},m.refs.map(id=>el('li',{},sourceLink(id)))))
    );
 }
 for(const m of businessModels){
   const b=el('button',{type:'button',class:'biz-pick','data-model':m.id,'aria-pressed':'false'},
      el('strong',{},m.name),el('small',{},m.short));
   b.addEventListener('click',()=>{businessFocus=m.id;refresh();});picker.append(b);
 }
 c.append(picker,pane);refresh();return c;
}

const labModels={
 chain:{title:'产业链增值税桥',fn:chainModel,fields:[['sales','不含税销售额（万元）',200],['wages','原工资（万元）',100],['compute','外购算力净价（万元）',60],['outputRate','软件销项税率（%）',6],['computeRate','算力税率（%）',6],['upstream','上游净采购（万元）',24],['upstreamRate','上游税率（%）',6],['currentShare','当期可抵比例（%）',100],['laterShare','以后可抵比例（%）',0]],refs:['V1','V2'],rows:r=>[['原企业应纳',r.base],['AI企业当期应纳',r.alt],['软件企业变化',r.appDelta],['上游缴款',r.upstreamVAT],['算力商净缴',r.providerNet],['当期全链变化',r.chain],['以后抵扣后的全链净变化（简化）',r.eventualDelta],['原付款 + 汇缴',r.baseCash],['AI付款 + 汇缴',r.altCash],['应用商期末留抵',r.retained],['算力商期末留抵',r.providerRetained]],note:'单位均为万元。销售固定、国内链、无其他进项与退款；若任何环节形成留抵，不能直接把当期变化外推为最终税负。非企业利润测算。'},
 rd:{title:'研发用途与所得税',fn:rdModel,fields:[['profit','普通扣除后应税所得（万元）',100],['labour','人工支出（万元）',40],['compute','算力支出（万元）',60],['labourEligible','人工合格比例（%）',100],['computeEligible','算力合格比例（%）',100],['extra','额外加计比例（%）',100],['taxRate','企业所得税率（%）',25]],refs:['T1','T6','T7'],rows:r=>[['合格研发',r.qualified],['额外扣除',r.deduction],['加计前所得税',r.baseline],['加计后所得税',r.after],['当期模拟减税',r.cashBenefit],['加计后应税所得',r.afterTaxBase],['新增可结转亏损（待核资格）',r.addedLoss]],note:'金额为万元。输入资格比例仅是假设；费用化支出情景，不自动认定政策资格。'},
 product:{title:'软件产品即征即退',fn:productModel,fields:[['sales','合格产品不含税销售（万元）',200],['rate','适用税率（%）',13],['threshold','实际税负标准（%）',3],['baselineCredit','原合规进项（万元）',0],['additionalCredit','新增合规进项（万元）',3.6]],refs:['V4','V13'],rows:r=>[['销项税',r.output],['传统应纳',r.base.payable],['传统模拟退税',r.base.refund],['传统净缴',r.base.net],['AI应纳',r.alt.payable],['AI模拟退税',r.alt.refund],['AI净缴',r.alt.net]],note:'仅假设符合软件产品即征即退全部条件，足额及时退抵。不把纯API、云或独立运维套用产品优惠。'},
 demand:{title:'降价与付费需求',fn:demandModel,fields:[['price','原不含税年费（元）',200],['quantity','原付费客户数',10000],['discount','降价比例（%）',10],['growth','付费量增长（%）',10],['rate','销项税率（%）',6]],refs:['V1'],rows:r=>[['原销售额（万元）',r.base],['变化后销售额（万元）',r.alt],['原销项（万元）',r.baseVAT],['新销项（万元）',r.altVAT],['维持销售所需量增（%）',r.needed],['新价格（元）',r.newPrice],['新客户数量',r.newQuantity]],note:'仅分析需求渠道，不含退税、其他成本与所得税。'},
 staff:{title:'软件企业人员比例情景',fn:staffingModel,fields:[['total','原月平均总人数',100],['rd','原研发人数',25],['bachelors','原本科及以上人数',40],['newTotal','新月平均总人数',80],['newRd','新研发人数',25],['newBachelors','新本科及以上人数',40]],refs:['T3','T4'],rows:r=>[['原研发占比（%）',r.rdBefore],['新研发占比（%）',r.rdAfter],['原本科及以上占比（%）',r.degreeBefore],['新本科及以上占比（%）',r.degreeAfter]],note:'人员比例仅为部分条件，仍须核查年度、研发、收入、知识产权及全部法定资格。'}
};
let labMode='chain';
function dl(name,text,mime){const u=URL.createObjectURL(new Blob([text],{type:mime})),a=el('a',{download:name,href:u});a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);}
function labView(){
 const c=el('section',{class:'card stack'},...title('研究实验室','从一笔真实交易到可复核证据。五种可编辑情景、九个案例、五张可下载的空白台账。所有数据均在本地处理。'));
 const bar=el('div',{class:'actions'}), pane=el('section',{class:'stack'}), cases=el('section',{class:'stack'});
 function pick(id){labMode=id;draw();}
 function draw(){
   const m=labModels[labMode], vals={},error=p('','error'), result=el('div',{class:'stack','aria-live':'polite'}), feedback=p('','hint');
   bar.replaceChildren(...Object.entries(labModels).map(([id,v])=>button(v.title,()=>pick(id),id===labMode?'primary':'normal')));
   const f=el('form',{class:'stack'},el('div',{class:'cols'},m.fields.map(([k,l,v])=>{vals[k]=el('input',{type:'number',step:'any',required:true,value:v});return field(l,vals[k]);})),error,el('div',{class:'actions'},el('button',{type:'submit',class:'btn primary'},'复算情景'),button('恢复示例',()=>{for(const [k,,v] of m.fields)vals[k].value=v;run();},'quiet')));
   function run(){try{
    const inputs=Object.fromEntries(Object.entries(vals).map(([k,v])=>[k,v.value===''?NaN:Number(v.value)])), data=m.fn(inputs),rows=m.rows(data);
    error.textContent='';feedback.textContent='';
    const details=rows.map(([k,v])=>k+'：'+(v==null?'待核验':format(v)));
    const sc=m.fields.map(([k,l])=>l+'='+inputs[k]).join('；');
    result.replaceChildren(el('div',{class:'table-wrap'},el('table',{class:'data-table'},el('thead',{},el('tr',{},el('th',{},'测算指标'),el('th',{},'模拟结果'))),el('tbody',{},rows.map(([k,v])=>el('tr',{},el('th',{scope:'row'},k),el('td',{},v==null?'待核验':format(v))))))),p(m.note,'notice'),links(m.refs),el('div',{class:'actions'},button('保存研究笔记',()=>{feedback.textContent=saveNote({kind:'calc',title:m.title,sections:[sc,...details,m.note],sources:m.refs.map(i=>sources[i])});},'quiet'),button('下载测算记录',()=>dl(m.title+'.md','# '+m.title+'\n\n'+sc+'\n\n'+details.join('\n')+'\n\n'+m.note+'\n'+m.refs.map(i=>sources[i].url).join('\n'),'text/markdown;charset=utf-8')),feedback));
   }catch(e){result.replaceChildren();error.textContent=e.message;}}
   f.addEventListener('submit',e=>{e.preventDefault();run();});pane.replaceChildren(el('h3',{},m.title),f,result);run();
 }
 const filters=el('select',{},option('all','全部案例'),...Array.from(new Set(publicCases.map(c=>c.category))).map(k=>option(k,k)));
 const search=el('input',{placeholder:'标题、事实、案例关键词',maxlength:100});
 function drawCases(){const q=search.value.toLowerCase(), list=publicCases.filter(x=>(filters.value==='all'||x.category===filters.value)&&[x.title,x.facts,x.findings].join(' ').toLowerCase().includes(q));cases.replaceChildren(...(list.length?list.map(x=>card(chip(x.category),el('h3',{},x.title),p(x.facts),p('研究认识：'+x.findings,'notice'),el('details',{},el('summary',{},'核验清单和原文'),el('ul',{},x.checks.map(y=>el('li',{},y))),links(x.refs)),x.model?button('打开对应测算',()=>{pick(x.model);pane.scrollIntoView({block:'start'});},'primary'):null,button('保存案例',()=>saveNote({kind:'source',sourceKey:x.id,title:x.title,sections:[x.facts,x.findings,...x.checks],sources:x.refs.map(i=>sources[i])}),'quiet'))):[p('没有匹配案例','hint')]));}
 filters.addEventListener('change',drawCases);search.addEventListener('input',drawCases);
 c.append(bar,pane,el('h3',{},'案例与证据库'),el('div',{class:'cols'},field('案例类型',filters),field('搜索案例',search)),cases,el('h3',{},'研究数据台账'),p('空白 CSV，可使用 Excel 打开。不要上传真实个人或企业保密资料。建议使用匿名编号，对无披露字段明确记缺失。','hint'),el('div',{class:'tile-list'},ledgerTemplates.map(t=>card(el('h3',{},t.name),p(t.headers.slice(0,5).join('、')+' 等 '+t.headers.length+' 项字段','hint'),button('下载 CSV 模板',()=>dl(t.file,toCsv(t),'text/csv;charset=utf-8'),'primary')))));
 draw();drawCases();return c;
}

function render(focus=false,initialNoteType='all'){
  if(tab==='ask'){root.replaceChildren(makeQna(el,button,field,p,askDraft));askDraft=null;}
  if(tab==='workflow'){const body=el('section',{class:'card stack'});panel(body);root.replaceChildren(el('div',{class:'work'},sidebar(),body));}
  if(tab==='evidence')root.replaceChildren(evidence());
  if(tab==='knowledge')root.replaceChildren(makeKnowledgeDesk({el,p,button,field,dl,save:saveNote,ask:question=>{askDraft={question};selectTab('ask');}}));
  if(tab==='industry')root.replaceChildren(makeDataDesk({el,p,button,field,dl}));
  if(tab==='calc')root.replaceChildren(calc());
  if(tab==='lab')root.replaceChildren(labView());
  if(tab==='notes')root.replaceChildren(notesView(initialNoteType));
  if(tab==='business')root.replaceChildren(renderBusiness());
  if(focus)document.querySelector('#panel-title')?.focus();
}
render();
