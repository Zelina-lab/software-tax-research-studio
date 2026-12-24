// All amounts are in RMB 10,000 unless a case says otherwise. Pure computations, no tax filing.
const finite=(v,name,min=0,max=1e9)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<min||v>max)throw Error(name+' 输入超出范围');return v};
const pct=(v,name)=>finite(v,name,0,100)/100;
const money=v=>finite(v,'金额');
const eps=1e-8;
export function chainModel({sales=200,wages=100,compute=60,outputRate=6,computeRate=6,upstream=24,upstreamRate=6,currentShare=100,laterShare=0}={}){
 for(const v of [sales,wages,compute,upstream])money(v);
 if(compute>wages||upstream>compute)throw Error('等额替代算例中算力净价不得超过工资，上游采购不得超过算力销售额');
 const o=pct(outputRate,'销项税率'),r=pct(computeRate,'算力服务税率'),u=pct(upstreamRate,'上游税率'),c=pct(currentShare,'当期可抵比例'),l=pct(laterShare,'以后可抵比例');
 if(c+l>1+eps)throw Error('当期与以后可抵比例合计不得超过100%');
 const b=sales*o, invoice=compute*r, upstreamVAT=upstream*u, providerNet=invoice-upstreamVAT;
 const alt=Math.max(0,b-invoice*c), retained=Math.max(0,invoice*c-b), eventual=Math.max(0,b-invoice*(c+l)), eventualRetained=Math.max(0,invoice*(c+l)-b);
 const appDelta=alt-b, chain=upstreamVAT+Math.max(0,providerNet)+appDelta, exact=providerNet>=-eps&&retained<=eps&&eventualRetained<=eps;
 return {base:b,alt,invoice,credit:invoice*c,retained,upstreamVAT,providerNet:Math.max(0,providerNet),providerRetained:Math.max(0,-providerNet),appDelta,chain,eventualDelta:exact?invoice*(1-c-l):null,baseCash:wages+b,altCash:wages-compute+compute+invoice+alt,exact};
}
export function rdModel({profit=100,labour=40,compute=60,labourEligible=100,computeEligible=100,extra=100,taxRate=25}={}){
 finite(profit,'普通扣除后应税所得',-1e9,1e9); money(labour); money(compute);
 const qualified=labour*pct(labourEligible,'人工合格比例')+compute*pct(computeEligible,'算力合格比例');
 const deduction=qualified*pct(extra,'额外加计比例'),rate=pct(taxRate,'所得税率'),baseline=Math.max(0,profit)*rate,after=Math.max(0,profit-deduction)*rate;
 return {qualified,deduction,baseline,after,cashBenefit:baseline-after,afterTaxBase:profit-deduction,addedLoss:Math.max(0,-(profit-deduction))-Math.max(0,-profit)};
}
export function productModel({sales=200,rate=13,baselineCredit=0,additionalCredit=3.6,threshold=3,eligible=true}={}){
 [sales,baselineCredit,additionalCredit].forEach(money);const output=sales*pct(rate,'税率'),floor=sales*pct(threshold,'实际税负标准');
 const calc=credit=>{const payable=Math.max(0,output-credit),retained=Math.max(0,credit-output),refund=eligible?Math.max(0,payable-floor):0;return{payable,refund,net:payable-refund,retained}};
 return{output,base:calc(baselineCredit),alt:calc(baselineCredit+additionalCredit)};
}
export function demandModel({price=200,quantity=10000,discount=10,growth=10,rate=6}={}){
 money(price);money(quantity);const d=pct(discount,'降价比例');if(d>=1)throw Error('价格不能降至0；请将降价比例设为小于100%');finite(growth,'付费量变化',-100,10000);
 const base=price*quantity/10000,alt=price*(1-d)*quantity*(1+growth/100)/10000,r=pct(rate,'销项税率');
 return{base,alt,baseVAT:base*r,altVAT:alt*r,needed:(1/(1-d)-1)*100,newPrice:price*(1-d),newQuantity:quantity*(1+growth/100)};
}
export function staffingModel({total=100,rd=25,bachelors=40,newTotal=80,newRd=25,newBachelors=40}={}){
 for(const [v,n] of [[total,'原人数'],[newTotal,'新人数']])finite(v,n,1,1e7);
 for(const [v,n,t] of [[rd,'原研发人数',total],[bachelors,'原本科及以上人数',total],[newRd,'新研发人数',newTotal],[newBachelors,'新本科及以上人数',newTotal]])finite(v,n,0,t);
 return{rdBefore:rd/total*100,rdAfter:newRd/newTotal*100,degreeBefore:bachelors/total*100,degreeAfter:newBachelors/newTotal*100};
}
export const ledgerTemplates=[
 {name:'企业税负与现金桥',file:'firm-tax-ledger.csv',headers:['企业匿名编号','会计期间','业务类型','不含税销售万元','工资万元','外购算力净额万元','销项税万元','进项税万元','实际缴税万元','退税到账万元','期末留抵万元','研发费用万元','所得税应税所得万元','原始凭证编号','数据状态/缺失原因']},
 {name:'产业链销进项配对',file:'chain-vat-ledger.csv',headers:['交易匿名编号','供应方匿名编号','采购方匿名编号','交易日期','交付实质','不含税金额万元','税目','税率百分比','销项税万元','当前可抵进项万元','以后可抵进项万元','永久不可抵万元','发票或完税凭证编号','区域','核验状态']},
 {name:'宏观税基与区域桥',file:'macro-tax-ledger.csv',headers:['期间','地区','终端应税销售万元','价格','实际付费数量','企业利润万元','工资总额万元','就业人数','税源归属依据','统计分母与期间','来源URL','缺失原因']},
 {name:'研发用途与费用归集',file:'rd-project-ledger.csv',headers:['项目匿名编号','研发活动描述','起止时间','人工费用万元','计算服务万元','自建设备折旧万元','日常经营支出万元','项目归集合格金额万元','研发日志或验收','当期应税所得万元','核验状态']},
 {name:'创新政策及兑现台账',file:'policy-support-ledger.csv',headers:['项目匿名编号','企业阶段','政策名称','官方原文URL','适用日期','申报资格','支持类型','名义金额万元','实际兑现金额万元','兑现日期','企业自付万元','新增研发投入万元','资金来源与是否重复支持','到期或退出状态']}
];
export function toCsv(template){return '\uFEFF'+template.headers.map(x=>'"'+x.replaceAll('"','""')+'"').join(',')+'\r\n'}
export const publicCases=[
 {id:'vat-chain',category:'情景算例',title:'外购算力60万元：单企业与产业链增值税',facts:'不含税销售200万元、净工资100万元，改为工资40万元+外购算力60万元；软件与算力服务税率均6%。上游投入24万元。',findings:'单企业12→8.4万元，供给端1.44+2.16万元；全链相抵为零仅适用于完整国内抵扣、终端需求固定且无退款差异。',checks:['核销售与算力服务税目、合同和抵扣凭证','区分未及时抵扣、留抵和永久不能抵扣','避免把进项税额当作现金补贴'],refs:['V1','V2'],model:'chain'},
 {id:'rd-use',category:'情景算例',title:'同样利润，不同用途：所得税加计扣除',facts:'普通扣除后应税所得100万元，人工40万元+算力60万元，假定适用25%所得税税率与100%额外加计。',findings:'全部符合研发条件时应纳税额0；仅40万元人工合格时应税所得60万元，应纳税额15万元。',checks:['合格研发活动和费用归集','利润不足与未来亏损弥补资格','区分费用化与资本化'],refs:['T1','T6','T7'],model:'rd'},
 {id:'product-refund',category:'情景算例',title:'软件产品即征即退：退税额减少不等于净缴下降',facts:'假定200万元合格软件产品，不含税，13%税率，实际税负标准3%，新增进项3.6万元。',findings:'传统退税20万、净缴6万；新增进项后退税16.4万、净缴仍6万。',checks:['符合资格并分别核算产品、服务','完整抵扣与及时退税','税负未达3%或不合格须另算'],refs:['V4','V13'],model:'product'},
 {id:'price-demand',category:'情景算例',title:'降价与销量：维持销售税基的临界点',facts:'年费200元，1万户付费客户，降价10%，假设销售税率6%不变。',findings:'量增10%销售198万元、销项11.88万元；量增20%销售216万元、销项12.96万元。至少增长约11.11%才能维持原税基。',checks:['区分新客户和旧产品迁移','分离价格与数量机制','成本增长与其他税种需另行估计'],refs:['V1'],model:'demand'},
 {id:'staff',category:'情景算例',title:'人员比例条件：AI减员不必然失去优惠资格',facts:'原100人、25名研发人员，假设减少20名非研发岗位。',findings:'研发人员不变时占比31.25%；研发也降到15人时占比18.75%。',checks:['汇算清缴年度月平均人员','同时检查学历、收入、研发和境内支出等全部条件','不自动认定优惠资格'],refs:['T3','T4'],model:'staff'},
 {id:'zz',category:'年报案例',title:'直真科技：自建算力的折旧与摊销',facts:'2025年年报披露算力服务折旧摊销7351.63万元，占总营业成本40.37%。',findings:'业务组合与资本结构变化可解释成本结构，但非AI替代劳动的因果证据。',checks:['年报成本分部与现金购建支出','设备折旧用途与进项抵扣','不把资本开支等同外购算力'],refs:['D12']},
 {id:'gs',category:'行业证据',title:'软件股估值与企业AI预算',facts:'高盛：IGV年内约跌5%，远期市盈率约25倍（2026年12月）；West Monroe：AI预算超过IT预算10%的受访买方从23%升至74%。',findings:'市场估值、采购意愿与实际税基是不同指标；问卷不是同一企业面板。',checks:['区分价格与实际销售收入','核企业合同、预算与已付金额','识别观察期间与样本变化'],refs:['R12','R13']},
 {id:'rct',category:'研究证据',title:'AI研发效率：两个随机试验不能简单相减',facts:'Cui等：4867名开发者完成任务量增约26%；METR早期2025试验：16名开发者246项任务，允许AI后耗时增加19%。',findings:'效率影响存在异质性；METR后来说明新实验面临选择和计时问题。',checks:['区分任务数量、质量、时长和费用','识别替代、互补及规模效应','不把特定研究直接当当前行业统一效率'],refs:['R14','R15','R16']},
 {id:'macro',category:'行业证据',title:'算力空间分布与宏观税基',facts:'2026年6月底全国智能算力2185 EFLOPS，东部55.9%；11个月全国税收174121亿元。',findings:'这些不同周期和分母的统计量不能直接推断地域税源分配或AI的税收贡献。',checks:['核企业组织和税收归属规则','沿跨区合同、发票与实际纳税主体','分开增值税、所得税、个税税基'],refs:['D10','D11','D2']},
];
