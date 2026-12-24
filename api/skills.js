// Explicit allowlisted researchers. Keep evidence lookup, modeling, and research design separate.
export const skills=[
 {id:'vat', name:'增值税与税负测算', topics:['vat-switch','input','product','credit','classification','advance','overseas','assets','embedded','compute-rental']},
 {id:'innovation', name:'所得税与创新政策', topics:['rd','income','life','shanghai','modelusage','eligibility']},
 {id:'transactions', name:'数据资产与并购', topics:['data','deal','tech','merger-rules']},
 {id:'research', name:'宏观与实证研究设计', topics:['macro','method','market-change','productivity','compute-industry','fiscal-data']}
];
export const skillOf=id=>skills.find(x=>x.topics.includes(id));
export function splitQuestion(q){
 const comparable=q.replace(/(研发费用加计扣除|算力税负|所得税优惠|留抵退税|数据资产|股权收购)[与和](并购|研发费用|股权收购|资产收购|增值税|即征即退|数据资产)/g,'$1；$2');
 return comparable.split(/(?:[;；。]|[?？](?=.+)|[，,]\s*(?=另外|同时还|再问)|(?:另外|顺便问|分别回答)[:：]?)\s*/).map(s=>s.trim()).filter(s=>s.length>=2).slice(0,3);
}
