import {reply,knowledgeCounts} from './local-answer.js';
import {businessModels,getQuestionGuide} from './business.js';
import {saveNote,noteMetrics} from './notes.js';
const quick=['今年软件行业的产值如何变化？','软件行业历年收入和利润','2026年12月政策更新','200万元工资换成算力，企业和供应链的增值税怎么变？','训练算力能做研发加计扣除吗？','软件并购时，股权收购和资产收购有什么区别？','上海算力券现在还可以申请吗？'];
let chat=[];
let activeBusiness='';
const calcNames={sales:'原不含税销售额（万元）',wages:'原工资总额（万元）',other:'其他可抵扣进项（万元）',compute:'外购算力净价（万元）',output:'销项税率（%）',rate:'算力税率（%）',share:'本期可抵比例（%）',salesDelta:'未税销售增减（万元）'};
const exampleInputs={sales:1000,wages:500,other:12,compute:200,output:6,rate:6,share:100,salesDelta:0};
const statusNames={answered:'知识库回答',scenario:'情景试算',needs_inputs:'需要更多条件',needs_verification:'待进一步核验',out_of_scope:'知识库暂无覆盖'};
export function makeQna(el,button,field,p,preset){
  const defaultPlaceholder='例如：今年软件行业的产值如何变化？也可提问税务政策、收入模式与企业经营。';
  const input=el('textarea',{id:'qa-question-input',required:true,maxlength:600,placeholder:defaultPlaceholder});
  if(preset?.question){input.value=preset.question;activeBusiness=preset.model||'';}
  const businessBox=el('select',{class:'qa-business-select'},el('option',{value:''},'不限软件业务'),
     businessModels.map(m=>el('option',{value:m.id},m.name)));
  businessBox.value=activeBusiness;

  const submit=el('button',{class:'btn primary',type:'submit'},'发送问题');
  const log=el('div',{class:'qa-thread',role:'log','aria-live':'polite'});
  const hint=p('','hint'); const error=p('','error');error.setAttribute('role','status');
  const clean=button('清空会话',()=>{if(submit.disabled)return;chat=[];paint();clearNumbers();input.value='';error.textContent='';input.focus();},'quiet');
  const use=q=>{input.value=q;input.focus();};
  const guidance=el('div',{class:'qa-context',id:'qa-business-guide','aria-live':'polite'});
  input.setAttribute('aria-describedby','qa-business-guide');
  const mainExamples=el('div',{class:'qa-suggestions'});
  const templateFeedback=p('','hint');templateFeedback.setAttribute('aria-live','polite');
  function examplesFor(queries){
    return queries.map(q=>button(q,()=>{
      if(input.value.trim()&&input.value.trim()!==q){templateFeedback.textContent='已保留你的草稿。若想换成示例，请先清空输入框。';input.focus();return;}
      use(q);templateFeedback.textContent='';
    }));
  }
  function applyGuide(){
    const selected=getQuestionGuide(businessBox.value);
    templateFeedback.textContent='';
    input.placeholder=selected?.example||defaultPlaceholder;
    mainExamples.replaceChildren(...examplesFor(selected?.examples||quick));
    guidance.replaceChildren();
    if(!selected){guidance.hidden=true;return;}
    guidance.hidden=false;
    guidance.append(el('strong',{class:'qa-context-title'},selected.label),
       el('ul',{class:'qa-context-chips'},selected.tips.map(x=>el('li',{},x))),
       button('填入提问模板',()=>{
         if(input.value.trim()){templateFeedback.textContent='已保留你写好的问题。可在原问题后补上方提示的信息；若想用模板，请先清空输入框。';input.focus();return;}
         use(selected.template);templateFeedback.textContent='请把【】里的提示换成你的实际情况。';
       },'quiet'));
  }
  businessBox.addEventListener('change',()=>{activeBusiness=businessBox.value;applyGuide();});

  const numbers={};
  const fields=Object.entries(calcNames).map(([key,label])=>{
     const v=el('input',{type:'number',step:'any',value:key==='salesDelta'?'0':'',placeholder:key==='salesDelta'?'0＝销售不变':''});
     numbers[key]=v;return field(label,v);
  });
  const numberBox=el('details',{class:'qa-scenario'},el('summary',{},'用自己的数字试算（选填）'),
    p('全填后可直接发送。金额用万元；税率填 6 表示 6%。这是等额替代情景。','hint'),
    el('div',{class:'cols qa-scenario-fields'},fields),
    el('div',{class:'actions'},button('填入标准算例',()=>prefill(exampleInputs)),button('清除参数',()=>{for(const [k,v] of Object.entries(numbers))v.value=k==='salesDelta'?'0':'';},'quiet')));
  function prefill(values){
    numberBox.open=true;
    for(const [k,v] of Object.entries(values))if(numbers[k])numbers[k].value=String(v);
  }
  function clearNumbers(){
    numberBox.open=false;
    for(const [k,v] of Object.entries(numbers))v.value=k==='salesDelta'?'0':'';
  }
  const form=el('form',{class:'stack qa-form'},field('业务口径（选填）',businessBox),guidance,field('输入你的问题',input),templateFeedback,numberBox,
    el('div',{class:'actions'},submit,clean,hint),error);
  applyGuide();
  const kc=knowledgeCounts();
  const coverage=el('div',{class:'ask-coverage'},[[kc.topics,'知识专题'],[kc.sources,'公开来源'],[kc.policies,'政策条目'],[kc.observations,'指标值']].map(([n,l])=>el('div',{},el('strong',{},n),el('small',{},l))));
  const root=el('section',{class:'card stack qa', 'aria-labelledby':'qa-title'},
    el('div',{class:'qa-intro'},el('div',{class:'kicker'},'不必先创建课题'),el('h2',{id:'qa-title'},'自由提问'),
       p('问软件财税、产业链、并购或选题。回答附原文；没有依据时会标明待核验。','lead')),
    p('可以按自己的话问','qa-label'),mainExamples,log,form,coverage,
    p('政策资料基准2026-12-08，新增法规与行业证据核查至2026-12-24。知识库检索与模拟计算在浏览器本地完成，不上传个人问题。不实时联网，不是通用大模型；请勿输入保密或个人敏感资料。','hint'));
  function paint(){
    log.replaceChildren(...chat.map(({q,r})=>{
      let ans=null;
      if(r){
        const more=r.related_reading?.length?el('details',{class:'qa-citations'},el('summary',{},'相关税屋资料（'+r.related_reading.length+'，不作为政策依据）'),
          el('ul',{},r.related_reading.map(s=>el('li',{},el('a',{href:s.url,target:'_blank',rel:'noopener noreferrer'},s.title),el('span',{class:'hint'},' · '+s.status))))):null;
        const citations=r.sources?.length?el('details',{class:'qa-citations'},el('summary',{},'查看来源（'+r.sources.length+'）'),
          el('ol',{},r.sources.map(s=>el('li',{},el('a',{href:s.url,target:'_blank',rel:'noopener noreferrer'},s.title),el('span',{class:'hint'},' · '+s.status))))):null;
        const noteStatus=p('','hint');noteStatus.setAttribute('aria-live','polite');
        const archive=button('存入研究笔记',()=>{try{noteStatus.textContent=saveNote({
          kind:r.scenario?'calc':'answer',title:q,
          sections:[...r.sections.flatMap(x=>[x.title+'：'+x.answer,...(x.details||[])]),r.disclaimer],
          sources:r.sources||[],metrics:r.scenario?noteMetrics(r.scenario,r.scenario_inputs):null
        });}catch(e){noteStatus.textContent=e.message;}},'quiet');
        ans=el('article',{class:'qa-answer'},el('div',{class:'qa-label'},statusNames[r.status]||'研究回答'),
          r.routing?.skills?.length?p('已查：'+r.routing.skills.map(s=>s.name).join('、')+'；已核对来源编号。','hint'):null,
          r.sections.map(s=>el('section',{class:'qa-section'},el('h3',{},s.title),p(s.answer),s.details?.length?el('ul',{},s.details.map(x=>el('li',{},x))):null,s.source_ids?.length?el('div',{class:'evidence-line'},s.source_ids.map(id=>{const hit=r.sources.find(x=>x.id===id);return hit?el('a',{href:hit.url,target:'_blank',rel:'noopener noreferrer'},id+' 原文'):null;})):null)),
          r.scenario_partial?el('div',{class:'actions'},button('带入已有参数',()=>{prefill(r.scenario_partial);numberBox.scrollIntoView({block:'nearest'});input.value='按填写的参数试算';input.focus();})):null,
          citations,more,r.suggestions?.length?el('div',{class:'qa-suggestions'},r.suggestions.map(s=>button(s,()=>use(s)))):null,
          p(r.disclaimer,'hint'),el('div',{class:'actions'},archive,noteStatus));
      }
      return el('div',{class:'qa-turn'}, el('div',{class:'qa-question'},el('div',{class:'qa-label'},'你的问题'),p(q)),ans);
    }));
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();const q=input.value.trim();if(!q||submit.disabled)return;
    const scenarioContext=chat.at(-1)?.r?.scenario_inputs||undefined;
    let scenario;
    if(numberBox.open&&Object.entries(numbers).some(([k,v])=>k!=='salesDelta'&&v.value!=='')){
      const missing=Object.keys(numbers).filter(k=>numbers[k].value==='');
      if(missing.length){error.textContent='试算还差：'+missing.map(k=>calcNames[k]).join('、')+'。';numbers[missing[0]].focus();return;}
      scenario=Object.fromEntries(Object.entries(numbers).map(([k,v])=>[k,Number(v.value)]));
    }
    const turn={q};const history=chat.filter(x=>x.r).slice(-3).map(x=>x.q);chat.push(turn);if(chat.length>12)chat.shift();paint();
    submit.disabled=true;clean.disabled=true;hint.textContent='正在查找知识库依据…';error.textContent='';
    const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),11000);
    try{
      const out=reply({question:q,history,business_model:businessBox.value||undefined,scenario,scenario_context:scenarioContext});
      turn.r=out;input.value='';if(scenario)clearNumbers();paint();
      log.lastElementChild?.scrollIntoView({block:'nearest'});
    }catch(e){chat=chat.filter(x=>x!==turn);paint();error.textContent=e.name==='AbortError'?'此次请求超时，请重试。':e.message;}
    finally{clearTimeout(timer);submit.disabled=false;clean.disabled=false;hint.textContent='';}
  });
  paint();return root;
}
