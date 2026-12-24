import {readFile,writeFile} from 'node:fs/promises';
const path=new URL('../dist/data.js',import.meta.url);
const raw=await readFile(path,'utf8');
const data=JSON.parse(raw.replace(/^export default\s+/,'').replace(/;\s*$/,''));
const items=[
['R12','Goldman Sachs《2026: 3 Themes in Charts》p.34–35','https://www.goldmansachs.com/pdfs/insights/goldman-sachs-research/2026-three-themes-in-charts/TOM-2026-Summary-Redacted.pdf#page=34','2026-12-17','研究报告','2026年12月14日IGV年内约跌5%；12月11日远期市盈率约25倍，春季约22倍。股价与估值不等于企业真实收入或税基。',['软件行业','估值','护城河','AI冲击','IGV']],
['R13','West Monroe《The New Rules of Enterprise Software & AI Spend》','https://www.westmonroe.com/press-releases/survey-enterprise-ai-spending-surges','2026-11-05','行业调查','AI支出占IT预算超过10%的受访买方比例：2025年23%、2026年74%；两年调查样本并非同一企业面板。买方订阅、用量偏好与卖方预期不同。',['AI预算','订阅','按用量','按成果','软件收费','采购']],
['R14','Cui等《The Effects of Generative AI on High-Skilled Work》','https://pubsonline.informs.org/doi/10.1287/mnsc.2025.00535','2026-02-27','同行评议研究','4867名开发者三项现场实验，任务完成数平均增加约26%；不是工时减少26%或人员替代率。',['AI编程','生产率','研发效率','随机实验']],
['R15','METR《Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity》','https://metr.org/Early_2025_AI_Experienced_OS_Devs_Study-paper.pdf','2025-07-10','随机实验','早期2025年、16位开发者、246项熟悉代码库的任务；允许使用AI后平均耗时增加19%。不可外推为全部开发者或当前工具效果。',['研发效率','程序员','工时','METR','随机实验']],
['R16','METR《We are Changing our Developer Productivity Experiment Design》','https://metr.org/blog/2026-02-24-uplift-update/','2026-02-24','研究更新','研究者解释新实验存在参与选择和多智能体并行工时测量问题，数据不足以可靠量化2026年效率提升。',['METR','研发效率','选择偏差','工时']],
['D9','工信部《“人工智能+软件”专项行动实施方案》新闻发布会','https://www.miit.gov.cn/xwfb/xwfbh/bxwfbh/art/2026/art_95c0b992336a4cb1b87ec3ccc576a669.html','2026-09-11','官方产业信息','到2028年推广应用目标覆盖2万家规模以上软件企业，是目标而非已经实现的数量。',['人工智能+软件','智能体','产业政策','研发']],
['D10','工信部《2026年上半年工业和信息化发展情况》发布会','https://hca.miit.gov.cn/xwdt/xydt/art/2026/art_07afd3e803384225b75e4907246d3721.html','2026-07-20','官方统计','截至6月底智能算力2185 EFLOPS（FP16），同比177%；东部占55.9%。供给容量不能直接作为企业采购、利润或税源。',['算力','东部','区域','智能算力']],
['D11','财政部《2026年1—11月财政收支情况》','https://gks.mof.gov.cn/tongjishuju/202612/t20261218_4006919.htm','2026-12-18','官方统计','2026年1—11月全国税收收入174121亿元，同比增长5.6%。全国税收统计不能据此归因于AI。',['税收收入','宏观','财政收支','2026年']],
['D12','直真科技《2025年年度报告》p.25–26','https://static.cninfo.com.cn/finalpage/2026-04-29/1225242401.PDF#page=25','2026-04-29','上市公司披露','2025年算力服务折旧与摊销7351.63万元，占公司营业成本40.37%。业务组合改变不代表所有减少的工资都由AI替代。',['直真科技','成本结构','自建算力','折旧','年报']]
];
for(const [id,title,url,date,publisher,usage,tags] of items)data.sources[id]={id,title,url,date,publisher,usage,tags,kind:id.startsWith('D')?'statistics':'research',grade:id.startsWith('D')?'A':'B',checked_through:'2026-12-24'};
data.sector.research_verified_through='2026-12-24';
data.sector.version='2026-12-24.1';
await writeFile(path,'export default '+JSON.stringify(data)+';\n');
