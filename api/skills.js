// Explicit allowlisted researchers. Keep evidence lookup, modeling, and research design separate.
export const skills=[
 {id:'business',name:'经营分析与会计',topics:['ai-cost','ai-pricing','ai-sourcing','arr','retention','unit-economics','capital-v-buy','recognition','outcome-rec','gross-net']},
 {id:'compliance',name:'税收征管与新规',topics:['new-vat-form','new-reconsider','tax-dispute','tax-recovery','e-invoice','deduction-evidence','platform-tax','platform-risk','ai-compliance','ai-label','policy-updates']},
 {id:'vat', name:'增值税与税负测算', topics:['vat-switch','input','product','credit','classification','advance','overseas','assets','embedded','compute-rental','small-vat','discount-vat']},
 {id:'innovation', name:'所得税与创新政策', topics:['rd','income','life','shanghai','modelusage','eligibility','innovation-elig','subsidy-tax','loss','equity-incentive','venture','sme-program','small-company','rd-prepay','high-tech','eit-settle']},
 {id:'transactions', name:'数据资产与并购', topics:['data','deal','tech','merger-rules','privacy-deal','tp']},
 {id:'research', name:'宏观与实证研究设计', topics:['macro','method','market-change','productivity','compute-industry','fiscal-data','stats-method','research-data','event-ident','demand-elasticity','policy-eval','regional-chain','rd-data','salary-data','job-data','digital-scope','digital-invest','customer-service','kingsoft','yonyou','zws','taxfriend']}
];
export const skillOf=id=>skills.find(x=>x.topics.includes(id));
export function splitQuestion(q){
 const comparable=q.replace(/(研发费用加计扣除|算力税负|所得税优惠|留抵退税|数据资产|股权收购)[与和](并购|研发费用|股权收购|资产收购|增值税|即征即退|数据资产)/g,'$1；$2');
 return comparable.split(/(?:[;；。]|[?？](?=.+)|[，,]\s*(?=另外|同时还|再问)|(?:另外|顺便问|分别回答)[:：]?)\s*/).map(s=>s.trim()).filter(s=>s.length>=2).slice(0,3);
}
