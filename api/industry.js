import {sources} from '../dist/engine.js';
// Data points are transcribed government releases. Each row is its own publication vintage.
// Total revenue/profit are RMB 100 million; exports are USD 100 million.
// Product/service/cloud shares use separate denominators. Null means not published in the release.
export const industryRows=[
 // year, months, source, revenue, yoy, profit, yoy, exports, yoy, productShare, productGrowth, serviceShare, serviceGrowth, cloudShare, cloudGrowth, basicGrowth, industrialGrowth, icGrowth, ecommerceGrowth, securityGrowth, embeddedGrowth, eastShare
 [2021,12,'Y21',94994,17.7,11875,7.6,521,8.8,25.7,12.3,63.5,20,12.9,21.2,null,24.8,21.3,33,13,19,80.2],
 [2022,12,'Y22',108126,11.2,12648,5.7,524.1,3,24.6,9.9,64.9,11.7,14.9,8.7,null,14.3,12,18.5,10.4,11.3,82],
 [2023,12,'Y23',123258,13.4,14591,13.6,514.2,-3.6,23.6,11.1,65.9,14.7,15.4,15.4,null,12.3,6.4,9.6,12.4,10.6,81.8],
 [2024,12,'Y24',137276,10,16953,8.7,569.5,3.5,22.2,6.6,67.2,11,15.3,9.9,6.9,7.4,16.4,11.4,5.1,11.8,82.3],
 [2025,12,'D1',154831,13.2,18848,7.3,627.3,7.7,20.9,10.4,68.7,14.7,15.3,13.6,11.1,9.7,18.9,12.7,6.7,9.3,83.1],
 [2026,2,'M02',21534,11.7,2693,7.3,103.8,12.7,21.9,7.8,67.2,13.1,19.4,11.4,8.1,9.4,15.7,10.5,6.2,12.3,85.5],
 [2026,3,'M03',34920,11.6,3894,1,156,12.7,22.7,8.5,67.1,13,17.4,13.1,8.3,6.8,14,9.5,7.5,10.7,84.4],
 [2026,4,'M04',46686,10.9,5304,2.2,206.5,13,22.4,8,67.1,12,17.1,12.6,9.1,9.1,18.3,7.8,7,11.5,84.1],
 [2026,5,'M05',62451,10.3,7173,2.2,276.5,12.8,21.8,6.9,68.5,11.3,16.4,12.1,10,8.6,19.2,5.1,6.5,12.5,84.7],
 [2026,6,'M06',77182,9.5,8999,1,337.9,11.4,21.7,6.9,68.5,10.4,16.8,12.1,10.6,8.2,20.1,5.5,6.3,10.6,84.4],
 [2026,7,'M07',89785,9.2,10396,1.3,406.1,12.2,21.6,6.3,68.7,10,16.7,12.3,9.4,8.4,21.5,5.1,6.2,10.5,83.9],
 [2026,8,'M08',102820,8.8,11837,1.3,459.9,12.5,21.5,6,68.7,9.6,17.3,11.1,9.8,8.3,21.6,5.3,5.7,10.4,83.9],
 [2026,9,'M09',118031,8.4,13300,1.6,519.4,12.2,20.8,5,69.5,9.3,17.9,10.2,7.8,7.3,23.3,4.9,5.4,10.3,83.5],
 [2026,10,'D2',132352,8.1,14814,.9,585.2,12.4,20.8,4.8,69.4,9,17.9,10.2,7.7,7.4,22.4,4.1,5.2,9.5,83.2]
];
const industryStats=industryRows.map(([year,months,id,revenue,growth,profit,profitGrowth,exports,exportGrowth,productShare,productGrowth,serviceShare,serviceGrowth,cloudShare,cloudGrowth,basicGrowth,industrialGrowth,icGrowth,ecommerceGrowth,securityGrowth,embeddedGrowth,eastShare])=>({year,months,id,revenue,growth,profit,profitGrowth,exports,exportGrowth,productShare,productGrowth,serviceShare,serviceGrowth,cloudShare,cloudGrowth,basicGrowth,industrialGrowth,icGrowth,ecommerceGrowth,securityGrowth,embeddedGrowth,eastShare}));
const industryLabels=x=>x.months===12?x.year+'年全年':x.year+'年1—'+x.months+'月';
const percentage=x=>x==null?'该报告未公布':x+'%';
const overview=x=>industryLabels(x)+'：软件业务收入 '+x.revenue.toLocaleString('zh-CN')+' 亿元（'+(x.revenue/10000).toFixed(4)+' 万亿元），同比 '+percentage(x.growth)+'；利润总额 '+x.profit.toLocaleString('zh-CN')+' 亿元，同比 '+percentage(x.profitGrowth)+'；出口 '+x.exports+' 亿美元，同比 '+percentage(x.exportGrowth)+'。';
const industryBoundary='来源是各期工信部发布值与官方可比同比。统计范围、修订及样本变化使跨期原始金额不能直接推算同比；业务收入不等同于增加值、税基或AI产值。';
const isIndustryQuestion=q=>/软件(?:和信息技术服务|与信息技术服务|信息技术服务|行业|产业|业|业务)|信息技术服务业|工业软件|基础软件|嵌入式软件|嵌入式系统软件|信息安全(?:行业|收入)|集成电路设计|云计算.*大数据|数字产业|数字经济.*(?:规模|增长)|信息传输.*增加值/.test(q)&&/产值|规模|营收|收入|增长|增速|同比|趋势|利润|出口|占比|结构|地区|排名|经济运行|市场规模|多少|发展|怎么样|增加值|gdp|历年/.test(q)&&!/怎么缴|税率|税负|纳税|抵扣|归集|加计扣除|免税|退税|所得税|增值税|发票|申报|税收优惠|会计处理|如何确认收入|股权|并购|股价|估值|ai预算|ai.*替代|护城河|金山办公|用友|中望|直真科技|税友|平均工资|薪酬|从业人员|就业|研发投入|研发经费|工资水平/.test(q);
export function industryReply(q,base,sourceRows,examples){
 if(!isIndustryQuestion(q))return null;
 const make=(status,sections,ids,suggestions=['软件行业历年收入变化','软件行业收入结构如何变化','软件行业利润是否同步增长'])=>({...base,status,sections,sources:sourceRows(ids,base.as_of,base.jurisdiction),suggestions,routing:{skills:[{id:'industry',name:'产业统计与行业运行'}],coverage:status==='answered'?'matched':'partial',reference_check:'passed',subquestion_count:1}});
 const avail=industryStats.filter(x=>sources[x.id].date<=base.as_of);
 if(base.as_of>'2026-12-24')return make('needs_verification',[{title:'超出资料核查日期',answer:'行业数据核查至2026-12-24，不能确认所问日期已有新报告。',details:avail.length?[overview(avail.at(-1)),industryBoundary]:[industryBoundary]}],avail.length?[avail.at(-1).id]:[]);
 if(!avail.length)return make('needs_verification',[{title:'该日期没有可用行业统计',answer:'尚未找到所问日期之前发布的资料。',details:[industryBoundary]}],[]);
 if(/数字产业|数字经济.*规模/.test(q))return make(base.as_of>='2026-11-24'?'answered':'needs_verification',[{title:'数字产业（较软件业更宽）',answer:base.as_of>='2026-11-24'?'2026年前三季度数字产业收入32.41万亿元，同比增长14.8%；利润2.78万亿元，同比增长23.4%。':'该时点尚无本库已收录的数字产业报告。',details:['数字产业覆盖电子信息制造、通信、软件和信息技术服务、互联网等，不能把它的规模当成单一软件行业产值。']}],base.as_of>='2026-11-24'?['DIG26']:[]);
 if(/增加值|gdp/.test(q)&&!/产值|收入|营收/.test(q)&&/202[1-5]年/.test(q))return make('needs_verification',[{title:'历史增加值统计待查',answer:'已收录十四五期间年均实际增速13.1%（信息传输、软件和信息技术服务业），但未收录指定历史年的增加值金额。',details:['不要用业务收入替代增加值。']}],['NBS5']);
 if(/增加值|gdp/.test(q)&&!/产值|收入|营收/.test(q))return make(base.as_of>='2026-10-20'?'answered':'needs_verification',[{title:'信息传输、软件和信息技术服务业增加值',answer:base.as_of>='2026-10-20'?'国家统计局初步核算：2026年前三季度增加值58,522亿元，按不变价同比增长10.4%；第三季度单季17,187亿元，同比增长9.8%。':'该时点的增加值统计尚未收录。',details:['这一国民经济行业门类包括信息传输，不是单独软件业；与工信部业务收入不可互换。']}],base.as_of>='2026-10-20'?['NBS26']:[]);
 const years=[...q.matchAll(/(20\d\d)\s*年?/g)].map(m=>+m[1]);let yr=years.at(-1)||(/去年|上年/.test(q)&&!/同比|较上年/.test(q)?2025:2026);
 const num=q.match(/(?:1\s*[-—–~至到]\s*|前|截至\s*)(\d{1,2})\s*(?:个)?月/);
 let month=num?+num[1]:/一季度|第一季度|q1/.test(q)?3:/上半年|前半年/.test(q)?6:/前三季度|前3季度/.test(q)?9:/全年|全年度|年底/.test(q)?12:null;
 const rows=avail.filter(x=>x.year===yr);
 const row=month!=null?rows.find(x=>x.months===month):rows.at(-1);
 const history=/历年|近[五5]年|近几年|十四五|长期趋势|历史趋势|这几年|近年来/.test(q)||years.length>=2;
 if(history){
  const chosen=avail.filter(x=>x.months===12&&(!years.length||x.year>=Math.min(...years)&&x.year<=Math.max(...years)));
  const latest=avail.at(-1);if(!years.length&&latest.months!==12)chosen.push(latest);
  if(chosen.length)return make('answered',[{title:'年度与最新累计行业数据',answer:'按各期工信部原始发布值列示；未将未完成年度作为全年。',details:[...chosen.map(overview),industryBoundary]}],chosen.map(x=>x.id));
 }
 if(!row)return make('needs_verification',[{title:'指定统计期间未收录或尚未发布',answer:yr+'年'+(month?('1—'+month+'月'):'')+'的数据尚无可核验记录。',details:[...(avail.length?[overview(avail.at(-1))]:[]),'不能用最新累计值冒充指定期间或全年数据。',industryBoundary]}],avail.length?[avail.at(-1).id]:[]);
 let details=[];const refs=[row.id];let answer=overview(row);
 const isSector=/分领域|结构|占比|细分|工业软件|基础软件|信息技术服务|云计算|大数据|嵌入式|信息安全|集成电路|电子商务/.test(q);
 if(isSector||row.id==='D2'){
  details.push('分领域同比：软件产品 '+percentage(row.productGrowth)+'，信息技术服务 '+percentage(row.serviceGrowth)+'，基础软件 '+percentage(row.basicGrowth)+'，工业软件 '+percentage(row.industrialGrowth)+'。','云计算与大数据 '+percentage(row.cloudGrowth)+'，集成电路设计 '+percentage(row.icGrowth)+'，电商平台技术服务 '+percentage(row.ecommerceGrowth)+'，信息安全 '+percentage(row.securityGrowth)+'，嵌入式软件 '+percentage(row.embeddedGrowth)+'。','软件产品占全行业 '+percentage(row.productShare)+'，信息技术服务占 '+percentage(row.serviceShare)+'；云计算与大数据占信息技术服务 '+percentage(row.cloudShare)+'。');
 }
 if(/地区|区域|东部|西部|中部|东北|省|排名|山东|北京|广东|江苏|上海/.test(q)){
  details.push('东部地区软件收入占全国 '+percentage(row.eastShare)+'。');
  if(row.id==='D2')details.push('东、中、西、东北地区增速分别7.9%、13%、8.4%、3.4%；京津冀7.1%、长三角9.1%；京粤苏沪鲁为收入前五，增速6.8%、8.9%、8.6%、9.1%、4.8%。');
  else if(row.id==='D1')details.push('东、中、西、东北地区增速分别13.6%、12.6%、10.5%、9.8%；京津冀14.9%、长三角15.2%。');
  else details.push('详细省市金额及排名请查该期报告；不自动套用其他时期。');
 }
 if(row.id==='D2'&&/变化|趋势|放缓|增长|同比|今年|目前/.test(q)){const prev=avail.filter(x=>x.year===2026&&[3,6,9].includes(x.months));details.push('2026年累计收入增速：'+prev.map(x=>industryLabels(x)+' '+percentage(x.growth)).join('；')+'；前10月8.1%。增长延续但累计增速放缓；利润增速低于收入增速。');refs.push(...prev.map(x=>x.id));}
 if(/产值/.test(q)){details.unshift('“产值”在这里先按最常用的软件业务收入回答。严格的增加值是不同指标。');if(base.as_of>='2026-10-20'&&row.year===2026){details.push('另一个口径：统计局2026年前三季度信息传输、软件和信息技术服务业增加值58,522亿元，实际增长10.4%。该门类范围更广。');refs.push('NBS26');}}
 details.push(industryBoundary);if(yr===2026&&row.months<12)details.push('截至本库2026-12-24核查，最新已核实的工信部软件业报告覆盖1—10月，非2026全年。');
 return make('answered',[{title:industryLabels(row)+'中国软件业经济运行',answer,details,source_ids:refs}],refs);
}
