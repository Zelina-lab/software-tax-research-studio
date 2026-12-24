const data={"sector":{"version":"2026-12-24.2","verified_through":"2026-12-08","jurisdiction":"中国大陆","dependency_weights":{"external_dependency":0.2,"supplier_concentration":0.2,"validation_gap":0.15,"substitutability":0.15,"constraint_exposure":0.1,"switching_cost":0.2},"score_weights":{"gap":0.2,"method":0.15,"novelty":0.15,"data":0.2,"identification":0.15,"relevance":0.15},"tracks":{"saas":{"label":"SaaS、模型API与数字服务","strategic_case":"生产推理外购、订阅与按量收费，适合比较抵扣、现金流及需求弹性","variables":["战略相关性","瓶颈强度","政策密度","数据可得性","文献缺口"],"nodes":["cloud","data","model","app","demand"]},"industrial":{"label":"工业软件与嵌入式应用","strategic_case":"CAx、控制、仿真及实施，适合研究验证锁定、自主研发与产品退税","variables":["战略相关性","瓶颈强度","政策密度","数据可得性","文献缺口"],"nodes":["infra","platform","cloud","industrial","integration","demand"]},"lifecycle":{"label":"软件创新生命周期与轻资产并购","strategic_case":"对比亏损期支持、盈利期优惠、退出交易与数据权属","variables":["战略相关性","瓶颈强度","政策密度","数据可得性","文献缺口"],"nodes":["data","cloud","model","app","industrial","demand"]}},"nodes":[{"id":"infra","name":"GPU、服务器与能耗","tier":"上游","decision":"自建或外购；看设备可用率、负载与融资约束","metrics":["单位GPU小时成本","有效利用率","现金购置期"]},{"id":"platform","name":"基础软件与关键工具链","tier":"上游","decision":"商用、开源或自研；验证许可证、格式与接口依赖","metrics":["替代工具通过率","测试覆盖率","工程验证周期"]},{"id":"cloud","name":"云算力及托管","tier":"上游","decision":"预留、按量或多云；记录合格进项与切换成本","metrics":["GPU小时","按用量支出","供方CR3","留抵到账天数"]},{"id":"data","name":"语料、数据许可与治理","tier":"上游","decision":"自建、购买许可或委托标注；审授权目的、迁移和有效期","metrics":["已授权语料占比","重取数据成本","合规覆盖率"]},{"id":"model","name":"基础模型、推理及API","tier":"中游","decision":"微调、部署开源模型或外购API；分离训练与运营","metrics":["每千Token成本","质量调整单位成本","替代端点切换时长"]},{"id":"app","name":"办公、财税与垂直SaaS","tier":"中下游","decision":"订阅、调用或许可；比较预收期和人机成本","metrics":["续费率","算力与工资支出比","税后单位毛利"]},{"id":"industrial","name":"工业软件与嵌入式软件","tier":"中下游","decision":"许可证、产品交付或实施；归集退税与研发项目","metrics":["项目验收时长","研发强度","退款前后增值税"]},{"id":"integration","name":"系统集成、实施与维护","tier":"下游","decision":"验证是否独立交付；避免按企业名称判断税率","metrics":["客制化工时","合同组合结构","部署周期"]},{"id":"demand","name":"企业与家庭最终需求","tier":"终端","decision":"拆分可抵扣企业、中断抵扣的客户及消费者","metrics":["含税单价","最终用量","应税终端支出","客户可抵比例"]}],"edges":[["infra","cloud","投入产出"],["cloud","model","投入产出"],["data","model","训练/许可"],["data","app","数据权利"],["model","app","API与格式依赖"],["cloud","app","投入产出"],["cloud","industrial","算力/验证"],["platform","industrial","格式与验证锁定"],["industrial","integration","共同交付"],["industrial","demand","产品或服务销售"],["integration","demand","服务交付"],["app","demand","订阅或终端消费"]],"stages":[["S0","暂无可验证替代"],["S1","点工具或原型"],["S2","通过受控场景验证"],["S3","规模化导入"],["S4","生态成熟及可迁移"]],"topics":[{"id":"S01","tracks":["saas"],"type":"税负传导","title":"算力投入对SaaS企业增值税实缴和供应链税款分布的影响","shock":"经核验的模型模块分批上线；若上线内生仅作相关性","unit":"企业—季度与配对供应商发票","mechanism":"劳动转为可抵扣的外购服务；下游实缴减少、上游增加","outcomes":["净缴VAT/不含税销售额","供应链合计VAT","算力和工资支出比"],"method":"发票对账作机械分解；有可信分批采用时再做事件研究","variables":["不含税销售额","工资","算力采购净价及发票","进项抵扣资格","销项","退税"],"risks":["采购与需求同时增加","工资代扣个税不能计入企业自担VAT","交易级发票需授权"],"refs":["V1","V2","E2"],"scores":[4,4,4,2,3,5]},{"id":"S02","tracks":["saas","lifecycle"],"type":"研发政策","title":"研发加计是否改变软件企业训练投入与真实创新产出？","shock":"经逐年核对的资格及使用时点；2023年规则不是所有企业同幅冲击","unit":"软件企业—年度或研发项目","mechanism":"有效研发价格下降，盈利状况影响当期兑现","outcomes":["实际合格研发支出","有验收记录的版本","研发费用重分类"],"method":"核对既有优惠暴露差异；可比时用DID并报告预趋势和费用重分类","variables":["历史适用比例","应税利润","研发辅助账","研发交付与日志"],"risks":["政策同期覆盖面变化","分类可操纵","加计额不等于实际减税"],"refs":["T6","T7","E1","E3"],"scores":[5,4,4,2,3,5]},{"id":"S03","tracks":["industrial"],"type":"产品优惠","title":"工业软件产品即征即退如何与交付方式转换相互作用？","shock":"核验同一企业产品或交付合同实际变化，不把2026政策延续当新冲击","unit":"产品线—企业—季度","mechanism":"现金流、产品进项分摊与服务比重改变净缴及退款","outcomes":["退款额","净VAT","产品转订阅占比"],"method":"优先双口径前后对账；存在外生迁移批次再做准实验","variables":["合格产品收入","退款前应缴税","退款","产品服务合同分项"],"risks":["充值与收入确认不同","企业择时转订阅","共同进项分配变化"],"refs":["V4","V5","V13","D7"],"scores":[4,4,4,3,3,5]},{"id":"S04","tracks":["saas","lifecycle"],"type":"地方财政工具","title":"地方算力券促进新增研发，还是替代企业原有采购？","shock":"地区券通知、资格矩阵、审核与兑付日期；若有明确阈值先检验操纵","unit":"申请企业—季度","mechanism":"缓解现金约束与需求形成；也可能锁定供应商","outcomes":["实际新增训练量","无补贴后留存率","供应商集中度"],"method":"申请批次或资格边界的DID/RD，仅在可比与无操纵时采用","variables":["申请和未获补贴样本","券额和兑付日期","算力交易与自付额","项目质量"],"risks":["申请选择偏误","同期产业补贴","未获支持者难获得"],"refs":["I7","I9","E3"],"scores":[5,4,4,2,3,5]},{"id":"S05","tracks":["industrial","lifecycle"],"type":"基金与创新","title":"政府投资基金与研发税惠能否共同推动工业软件从验证到规模采用？","shock":"真实股权出资日期；基金投资选择不是随机分配","unit":"软件企业与被投项目年度","mechanism":"耐心资本缓解长周期风险，利润阶段税收政策影响后续投资","outcomes":["工程验证通过","首用复购","后续民间融资"],"method":"匹配案例与动态描述；有评分阈值或可信制度变化再做因果检验","variables":["实际出资和退出","技术验证记录","可兑现的税收收益","对照企业"],"risks":["基金选择赢家","估值不等于技术进步","退出结果仅长期可见"],"refs":["I5","I6","I8","T6"],"scores":[5,4,4,2,2,5]},{"id":"S06","tracks":["lifecycle"],"type":"轻资产并购","title":"软件并购结构如何影响无形资产税基和交易后现金税？","shock":"交割时点与股权/资产/业务包的交易方式；结构非随机","unit":"交易—目标公司","mechanism":"交易性质影响历史税基承继、增值税和优惠承接","outcomes":["税基变化","交割税款","税后现金流现值"],"method":"用公开案例做结构化比较，不把结构差异估为因果；无法取得合同则用模拟","variables":["交易对价与交易方式","税基","合规证明","模型和数据权利"],"risks":["涉密合同不可公开","会计估值不等于税基","个人信息不能直接迁移"],"refs":["M1","M2","M3","V5","V8"],"scores":[4,4,4,3,2,5]},{"id":"S07","tracks":["saas","industrial"],"type":"消费税基","title":"AI订阅降价对最终应税消费的影响：数量、用户类型与捆绑收费","shock":"可验证的分批价格或订阅方案调整；联合营销需单独控制","unit":"可比套餐—月份或区域","mechanism":"价格传导与需求弹性决定净消费税基，B2B/B2C分开","outcomes":["含税价","活跃付费量","净新增终端消费"],"method":"先以价格×数量拆解；有可信对照时再识别价格变化效应","variables":["套餐同质口径","成交量","客户可抵扣身份","竞品价格"],"risks":["免费用户不是税基","质量变化和加价混杂","中间交易重复计量"],"refs":["V1","E8","E7"],"scores":[4,4,4,2,3,5]},{"id":"S08","tracks":["industrial","lifecycle"],"type":"优惠期限","title":"软件所得税定期减免到期后的研发与就业动态","shock":"按获利年度和适用规则核验到期；到期与获利能力共变","unit":"软件企业—年度","mechanism":"盈利期有效税率上升与研发现金约束","outcomes":["研发投入与交付","研发岗位","软件业务收入"],"method":"以政策批次建立在险样本；做事件研究并检验预期效应和同期优惠","variables":["获利年度","优惠到期","实际应税所得","岗位结构"],"risks":["左截尾及未上市样本缺口","到期内生","优惠不可简单相乘"],"refs":["T3","T4","T5","E1"],"scores":[5,4,4,2,3,5]}],"research_verified_through":"2026-12-24","policy_supplement_through":"2026-12-24"},"sources":{"V1":{"id":"V1","title":"全国人大常委会，《中华人民共和国增值税法》（2024年通过，2026年1月1日施行），第4、6、8、10、12–16、21–22条。","url":"https://szs.mof.gov.cn/zhengcefabu/202412/t20241225_3950494.htm","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V2":{"id":"V2","title":"国务院，《中华人民共和国增值税法实施条例》（国务院令第826号），境内消费、跨境零税率及进项税额相关条款。","url":"https://szs.mof.gov.cn/zhengcefabu/202512/t20251230_3980881.htm","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V3":{"id":"V3","title":"财政部、税务总局，《关于增值税征税具体范围有关事项的公告》（2026年第9号），附件《销售服务、无形资产、不动产注释》。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5247431/content.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V4":{"id":"V4","title":"财政部、税务总局，《关于增值税法施行后增值税优惠政策衔接事项的公告》（2026年第10号），第五条第（四）项。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5247434/content.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V5":{"id":"V5","title":"财政部、税务总局，《关于增值税进项税额抵扣等有关事项的公告》（2026年第13号），第二、三部分。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5247494/content.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V6":{"id":"V6","title":"国家税务总局，《软件产品增值税超税负即征即退》，政策依据财税〔2011〕100号。","url":"https://www.chinatax.gov.cn/chinatax/n810219/n810744/c101947/c101948/c101950/c5176462/content.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V7":{"id":"V7","title":"财政部、税务总局，《关于完善增值税期末留抵退税政策的公告》（2025年第7号）。","url":"https://app.www.gov.cn/govdata/gov/202508/22/535167/article.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T1":{"id":"T1","title":"全国人大常委会，《中华人民共和国企业所得税法》（2018年修正），第4、8、12、18、28、30条。","url":"https://shanxi.chinatax.gov.cn/web/detail/sx-11400-545-1797242","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T2":{"id":"T2","title":"全国人大常委会，《中华人民共和国个人所得税法》（2018年修正），第2、3、6、9条及税率表一。","url":"https://www.chinatax.gov.cn/n810219/n810744/n3752930/n3752974/c3970366/content.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T3":{"id":"T3","title":"财政部、税务总局、发展改革委、工业和信息化部，《关于促进集成电路产业和软件产业高质量发展企业所得税政策的公告》（2020年第45号）。","url":"https://dl.mof.gov.cn/tongzhitonggao/202012/t20201218_3635555.htm","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T4":{"id":"T4","title":"工业和信息化部等四部门，2021年第10号公告，关于国家鼓励的软件企业条件。","url":"https://zhejiang.chinatax.gov.cn/art/2021/4/30/art_8409_82110.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T5":{"id":"T5","title":"国家税务总局，《国家鼓励的重点软件企业减免企业所得税》，含分类门槛和政策依据。","url":"https://www.chinatax.gov.cn/chinatax/c101916/c5167696/content.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T6":{"id":"T6","title":"财政部、税务总局，《关于进一步完善研发费用税前加计扣除政策的公告》（2023年第7号）。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5201978/content.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T7":{"id":"T7","title":"国家税务总局，《关于研发费用税前加计扣除归集范围有关问题的公告》（2017年第40号）。","url":"https://shanghai.chinatax.gov.cn/zcfw/zcfgk/qysds/201711/t435007.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T8":{"id":"T8","title":"国家税务总局所得税司、科技部政策法规与创新体系建设司，《研发费用加计扣除政策执行指引（2.0版）》（2023年），研发活动、归集、委外与管理部分。","url":"https://www.gov.cn/govweb/zhengce/202307/P020230713310076885421.pdf","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T9":{"id":"T9","title":"财政部、税务总局，《关于延长高新技术企业和科技型中小企业亏损结转年限的通知》（财税〔2018〕76号）。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5202426/content.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T10":{"id":"T10","title":"财政部、国家税务总局，《关于专项用途财政性资金企业所得税处理问题的通知》（财税〔2011〕70号）。","url":"https://guangdong.chinatax.gov.cn/gdsw/zjfg/2011-09/20/content_c466c018611d42a1ae91f65a9be88a3c.shtml","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T11":{"id":"T11","title":"财政部、国家税务总局，《关于完善股权激励和技术入股有关所得税政策的通知》（财税〔2016〕101号）。","url":"https://shanghai.chinatax.gov.cn/zcfw/zcfgk/qysds/201609/t427378.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T12":{"id":"T12","title":"国家税务总局，《创业投资企业和天使投资个人有关税收优惠政策》，含财税〔2018〕55号相关条件。","url":"https://www.chinatax.gov.cn/chinatax/c102175/c5178942/content.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T13":{"id":"T13","title":"财政部、税务总局，《关于延续执行创业投资企业和天使投资个人投资初创科技型企业有关政策条件的公告》（2023年第17号）。","url":"https://shanghai.chinatax.gov.cn/tax/zcfw/zcfgk/qysds/202308/t468158.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"M1":{"id":"M1","title":"财政部、国家税务总局，《关于企业重组业务企业所得税处理若干问题的通知》（财税〔2009〕59号）。","url":"https://zhejiang.chinatax.gov.cn/art/2009/4/30/art_8409_10677.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"M2":{"id":"M2","title":"财政部、国家税务总局，《关于促进企业重组有关企业所得税处理问题的通知》（财税〔2014〕109号）。","url":"https://www.mof.gov.cn/gkml/caizhengwengao/wg2015/wg201501/201505/t20150515_1232434.htm","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"M3":{"id":"M3","title":"财政部，《企业数据资源相关会计处理暂行规定》（财会〔2023〕11号，2024年1月1日起施行）。","url":"https://kjs.mof.gov.cn/zhengcefabu/202308/t20230821_3903354.htm","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"M4":{"id":"M4","title":"全国人大常委会，《中华人民共和国个人信息保护法》，第22–23条。","url":"https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_f374e8245320413181742e6d1baf4366.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I1":{"id":"I1","title":"国务院，《新时期促进集成电路产业和软件产业高质量发展的若干政策》（国发〔2020〕8号）。","url":"https://app.www.gov.cn/govdata/gov/202008/04/461493/article.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I2":{"id":"I2","title":"工业和信息化部等七部门，《关于推动未来产业创新发展的实施意见》（工信部联科〔2024〕12号）。","url":"https://www.miit.gov.cn/zwgk/zcwj/wjfb/yj/art/2024/art_ad15b0f08a714fd8888c0e31468b8c54.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I3":{"id":"I3","title":"国务院，《关于深入实施“人工智能+”行动的意见》（国发〔2025〕11号）。","url":"https://www.miit.gov.cn/xwfb/szyw/art/2025/art_f8bd63905b384841a84e643c1b9455c7.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I4":{"id":"I4","title":"《中华人民共和国国民经济和社会发展第十五个五年规划纲要》（2026年），现代化产业体系与数字中国相关篇章。","url":"https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/2026/2026_zt03/yw/202603/t20260314_1430877.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I5":{"id":"I5","title":"国务院办公厅，《关于促进政府投资基金高质量发展的指导意见》（国办发〔2025〕1号）。","url":"https://app.www.gov.cn/govdata/gov/202501/07/523418/article.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I6":{"id":"I6","title":"国家发展改革委，《政府投资基金投向评价管理办法（试行）》。","url":"https://zfxxgk.ndrc.gov.cn/web/iteminfo.jsp?id=20590","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I7":{"id":"I7","title":"上海市经济信息化委，《关于组织2026年度上海市“模塑申城”工程相关补贴申报工作的通知》。","url":"https://sheitc.sh.gov.cn/cyfz/20260507/cd1dcb1e5cb4449cbc36c69befafcc0a.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"D1":{"id":"D1","title":"2025年软件业运行情况","url":"https://www.miit.gov.cn/gxsj/tjfx/rjy/art/2026/art_65a12a560865432bb1548fdddc74f19c.html","checked_through":"2026-12-24","grade":"A","kind":"statistics","usage":"收入154831亿元、同比13.2%；利润18848亿元、同比7.3%。","date":"2026-01-30","publisher":"官方统计","tags":["软件行业","软件业","行业规模","产业数据"]},"D2":{"id":"D2","title":"2026年1—10月份软件业运行情况","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_dcd9decf2ded4937a402ac49bc07fa5d.html","checked_through":"2026-12-24","grade":"A","kind":"statistics","usage":"收入132352亿元、同比8.1%；利润14814亿元、同比0.9%；出口585.2亿美元、同比12.4%。","date":"2026-11-30","publisher":"官方统计","tags":["软件行业","软件业","行业规模","产业数据"]},"D3":{"id":"D3","title":"财政部，《2025年财政收支情况》（2026年1月30日），全国一般公共预算收入。","url":"https://gks.mof.gov.cn/tongjishuju/202601/t20260130_3982923.htm","checked_through":"2026-12-08","grade":"A","kind":"statistics","usage":"仅支持原文范围，不自动外推至企业个案"},"D4":{"id":"D4","title":"国家统计局，《投入产出表》专题。","url":"https://www.stats.gov.cn/hd/lyzx/zxgk/trccb/","checked_through":"2026-12-08","grade":"A","kind":"statistics","usage":"仅支持原文范围，不自动外推至企业个案"},"D5":{"id":"D5","title":"北京金山办公软件股份有限公司，《2025年年度报告》，第三节管理层讨论与分析。","url":"https://static.cninfo.com.cn/finalpage/2026-03-26/1225032227.PDF#page=16","checked_through":"2026-12-08","grade":"A","kind":"company_filing","usage":"仅支持原文范围，不自动外推至企业个案"},"E1":{"id":"E1","title":"Chen, Zhao, Zhikuo Liu, Juan Carlos Suárez Serrato, and Daniel Yi Xu. “Notching R&D Investment with Corporate Income Tax Cuts in China.” American Economic Review 111, no. 7 (2021): 2065–2100.","url":"https://www.aeaweb.org/articles?id=10.1257/aer.20191758","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E2":{"id":"E2","title":"Xing, Jing, Katarzyna Bilicka, Xipei Hou, and Sepideh Raei. “How Distortive Are Turnover Taxes? Evidence from China.” Journal of Development Economics 171 (2024).","url":"https://www.sciencedirect.com/science/article/pii/S0304387824000816","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E3":{"id":"E3","title":"OECD. The Impact of R&D Tax Incentives: Results from the OECD microBeRD+ Project (2023), executive summary.","url":"https://www.oecd.org/en/publications/the-impact-of-r-d-tax-incentives_1937ac6b-en.html","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E4":{"id":"E4","title":"Brynjolfsson, Erik, Danielle Li, and Lindsey R. Raymond. “Generative AI at Work.” Quarterly Journal of Economics 140, no. 2 (2025): 889–942.","url":"https://doi.org/10.1093/qje/qjae044","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E5":{"id":"E5","title":"Noy, Shakked, and Whitney Zhang. “Experimental Evidence on the Productivity Effects of Generative Artificial Intelligence.” Science 381 (2023): 187–192.","url":"https://pubmed.ncbi.nlm.nih.gov/37440646/","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E6":{"id":"E6","title":"IMF. Broadening the Gains from Generative AI: The Role of Fiscal Policies. Staff Discussion Note 2024/002 (2024).","url":"https://www.imf.org/en/Publications/Staff-Discussion-Notes/Issues/2024/06/11/Broadening-the-Gains-from-Generative-AI-The-Role-of-Fiscal-Policies-549639","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E7":{"id":"E7","title":"OECD. “Adopting Artificial Intelligence: From Technological Promise to Economic Gains.” OECD Economic Outlook, Volume 2026 Issue 2 (2026).","url":"https://www.oecd.org/en/publications/oecd-economic-outlook-volume-2026-issue-2_7d1b78b8-en/full-report/adopting-artificial-intelligence-from-technological-promise-to-economic-gains_0eaa0e7c.html","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E8":{"id":"E8","title":"OECD. International VAT/GST Guidelines (2017), chapters 2–3.","url":"https://www.oecd.org/en/publications/international-vat-gst-guidelines_9789264271401-en.html","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E9":{"id":"E9","title":"International Energy Agency. Energy and AI (2025), “Energy demand from AI.”","url":"https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"E10":{"id":"E10","title":"UK Competition and Markets Authority. AI Foundation Models: Update Paper (2024).","url":"https://www.gov.uk/government/publications/ai-foundation-models-update-paper","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"V8":{"id":"V8","title":"财政部、税务总局，《关于明确非应税交易等增值税有关事项的公告》（2026年第25号），第一条第（六）项及第十一条。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5252024/content.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案","date":"2026-08-27","tags":["非应税交易","折扣销售","价款折扣","增值税销售额"]},"M5":{"id":"M5","title":"财政部，《关于加强数据资产管理的指导意见》（财资〔2023〕141号）。","url":"https://www.mof.gov.cn/jrttts/202401/t20240115_3925914.htm","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V9":{"id":"V9","title":"财政部、税务总局，《关于发布〈长期资产进项税额抵扣暂行办法〉的公告》（2026年第15号），附件第五条及逐年调整条款。","url":"https://www.mof.gov.cn/jrttts/202602/t20260203_3983180.htm","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V10":{"id":"V10","title":"财政部、税务总局，《关于出口业务增值税和消费税政策的公告》（2026年第11号）第一、二条，跨境销售及退（免）税办法。","url":"https://szs.mof.gov.cn/zhengcefabu/202601/t20260131_3983038.htm","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V11":{"id":"V11","title":"国家税务总局，《出口业务增值税和消费税退（免）税管理办法》（国家税务总局公告2026年第5号）。","url":"https://shanghai.chinatax.gov.cn/zcfw/zcfgk/zzs/202602/t479288.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V12":{"id":"V12","title":"财政部、税务总局，《关于城市维护建设税计税依据确定办法等事项的公告》（2021年第28号），第一、二条。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5194989/content.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"V13":{"id":"V13","title":"财政部、国家税务总局，《关于软件产品增值税政策的通知》（财税〔2011〕100号），优惠范围、退税计算及第六条进项分摊；原文本税率须结合现行税法。","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5204304/content.html","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T14":{"id":"T14","title":"国家税务总局，《技术转让所得减免企业所得税》，及所引企业所得税法实施条例第九十条和相关规定。","url":"https://www.chinatax.gov.cn/chinatax/c101894/c5176336/content.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"T15":{"id":"T15","title":"国家税务总局，《关于发布〈特别纳税调查调整及相互协商程序管理办法〉的公告》（2017年第6号），无形资产价值贡献、关联劳务分析。","url":"https://www.chinatax.gov.cn/chinatax/n810341/n810765/n2511651/201703/c2712540/content.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"M6":{"id":"M6","title":"国家互联网信息办公室，《促进和规范数据跨境流动规定》（国家互联网信息办公室令第16号）。","url":"https://www.cac.gov.cn/2024-03/22/c_1712776612187994.htm","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I8":{"id":"I8","title":"国家发展改革委，《国家创业投资引导基金启动仪式在京举行》（2025年12月26日）。","url":"https://www.ndrc.gov.cn/xwdt/xwfb/202512/t20251226_1402664.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"I9":{"id":"I9","title":"国家市场监督管理总局，《公平竞争审查条例实施办法》（2026年10月16日修正），涉及经营者选择、税收与财政支持的审查规则。","url":"https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/fgs/art/2026/art_d1f14a9d18ec42f0abc671d1034e2c35.html","checked_through":"2026-12-08","grade":"A","kind":"official","usage":"仅支持原文范围，不自动外推至企业个案"},"D6":{"id":"D6","title":"国家统计局、科学技术部、财政部，《2025年全国科技经费投入统计公报》（2026年），全国研发经费与财政科技支出。","url":"https://www.stats.gov.cn/sj/zxfb/202610/t20261016_1965512.html","checked_through":"2026-12-24","grade":"A","kind":"statistics","usage":"2025全国研发经费39288.2亿元、增8.2%、占GDP2.80%。","date":"2026-10-16","tags":["全国研发经费","研发强度","科技投入"]},"D7":{"id":"D7","title":"广州中望龙腾软件股份有限公司，《2025年年度报告》，主要会计数据及指标、非经常性损益分类及税项。","url":"https://static.cninfo.com.cn/finalpage/2026-04-23/1225144244.PDF#page=11","checked_through":"2026-12-08","grade":"A","kind":"company_filing","usage":"仅支持原文范围，不自动外推至企业个案"},"D8":{"id":"D8","title":"税友软件集团股份有限公司，《2026年半年度报告》，第三节管理层讨论与分析及财务报表税项。","url":"https://static.cninfo.com.cn/finalpage/2026-08-21/1225484533.PDF#page=14","checked_through":"2026-12-08","grade":"A","kind":"company_filing","usage":"仅支持原文范围，不自动外推至企业个案"},"E11":{"id":"E11","title":"OECD. Corporate Tax Statistics 2026, “Tax Incentives for Research and Development.”","url":"https://www.oecd.org/en/publications/corporate-tax-statistics-2026_73af6222-en/full-report/tax-incentives-for-research-and-development_01cf85d0.html","checked_through":"2026-12-08","grade":"B","kind":"research","usage":"只支持所列研究及样本"},"V14":{"id":"V14","title":"国家税务总局：关于算力企业增值税政策即问即答（机架、服务器租赁）","url":"https://www.chinatax.gov.cn/chinatax/c102414/c5252007/content.html","kind":"official_guidance","grade":"A","checked_through":"2026-12-08","usage":"一般纳税人单独提供机架、服务器等有形动产经营租赁，适用13%。不能把这一口径套到所有算力、云服务、模型 API 或按 Token 交易。","tags":["算力","服务器租赁","机架","GPU","13%","增值税"],"publisher":"国家税务总局货物和劳务税司","date":"2026-08-27","related":["V1","V3"]},"V15":{"id":"V15","title":"浙江税务：软件产品增值税即征即退进项分摊方式资料报送与信息报告","url":"https://zhejiang.chinatax.gov.cn/art/2026/4/8/art_26346_652720.html","kind":"official_guidance","grade":"A","checked_through":"2026-12-08","usage":"浙江办税指南。适合核对进项分摊方式和材料；外省以当地现行办理要求为准。","tags":["软件产品","即征即退","嵌入式","进项分摊","浙江"],"publisher":"国家税务总局浙江省税务局","date":"2026-04-08","related":["V4","V13"]},"M7":{"id":"M7","title":"国家税务总局《关于企业重组业务所得税处理有关征管问题的公告》（2026年第13号）","url":"https://shanghai.chinatax.gov.cn/tax/zcfw/zcfgk/qysds/202607/t480970.html","kind":"official","grade":"A","checked_through":"2026-12-08","usage":"适用于公告所列重组日的企业重组业务。就合并、分立核对居民企业股东、同意比例、关键股东及12个月转让限制；不是财政部、税务总局同号增值税公告。","tags":["软件并购","资产重组","合并","分立","企业所得税","持股"],"publisher":"国家税务总局","date":"2026-07-08"},"T16":{"id":"T16","title":"国家发展改革委等：2026年享受税收优惠政策的企业清单制定工作通知（发改高技〔2026〕487号）","url":"https://www.ndrc.gov.cn/xxgk/zcfb/tz/202604/t20260409_1404580.html","kind":"official","grade":"A","checked_through":"2026-12-08","usage":"用于核查2026年度重点软件企业清单的范围、办理流程和当批时间，不代表现在仍可申请，也不能套给所有软件企业。","tags":["重点软件企业","所得税","五免","清单","两免三减半"],"publisher":"国家发展改革委等","date":"2026-04-09","related":["T3","T4","T5"]},"I10":{"id":"I10","title":"工业和信息化部办公厅：普惠算力赋能中小企业发展专项行动","url":"https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_58259bfb30924d6bb225b82b66d1008d.html","kind":"official","grade":"A","checked_through":"2026-12-08","usage":"用于研究卡时、核时、Token 计费和算力券等地方工具。政策鼓励不等于企业有自动领取资格，实际以各地批次公告及兑付为准。","tags":["算力券","Token","AI","软件","补贴","财政支持"],"publisher":"工业和信息化部办公厅","date":"2026-04-02"},"M8":{"id":"M8","title":"财政部会计司：《企业数据资源相关会计处理暂行规定》答记者问","url":"https://m.mof.gov.cn/zcjd/202308/t20230821_3903359.htm","kind":"official_guidance","grade":"A","checked_through":"2026-12-08","usage":"说明数据资源入表仍遵循现行会计确认与计量条件；该问答本身不设定所得税税基或扣除金额。","tags":["数据资产","数据资源","入表","无形资产","税基"],"publisher":"财政部会计司","date":"2023-08-21","related":["M3"]},"SW1":{"id":"SW1","title":"“信息传输、软件和信息技术服务业”财税政策汇总","url":"https://www.shui5.cn/article/dd/37806.html","kind":"shui5_index","grade":"B","checked_through":"2026-12-08","usage":"行业历史政策索引，含过期或失效条款。用于查文件沿革；2026年口径请回查官方政策原文。","tags":["税屋","软件","即征即退","软件企业","所得税","两免三减半"],"publisher":"税屋汇总","date":"2019-01-01","related":["V4","V13","T3","T4","T16"]},"SW2":{"id":"SW2","title":"软件产品增值税政策的通知（财税〔2011〕100号，税屋转载）","url":"https://www.shui5.cn/article/19/51620.html","kind":"shui5_reprint","grade":"B","checked_through":"2026-12-08","usage":"可对照软件产品范围、嵌入式销售额与进项分摊；旧文本所列税率不能直接用于现行测算。以官方原文和现行衔接公告为准。","tags":["税屋","软件产品","即征即退","嵌入式","进项分摊"],"publisher":"税屋转载","date":"2011-10-13","related":["V13","V4","V15"]},"SW3":{"id":"SW3","title":"长期资产进项税抵扣政策要点及底层逻辑","url":"https://www.shui5.cn/article/15/196343.html","kind":"shui5_analysis","grade":"B","checked_through":"2026-12-08","usage":"适合梳理混合用途和逐年调整的实务问题。用于软件企业自建服务器的研究线索，不能类推到外租设备或按量购买 API。","tags":["税屋","自建算力","服务器","500万元","混合用途","进项抵扣"],"publisher":"刘宏伟，税屋刊载","date":"2026-11-13","related":["V2","V9"]},"SW4":{"id":"SW4","title":"企业重组所得税处理新规的8个关键场景","url":"https://www.shui5.cn/article/75/24218.html","kind":"shui5_analysis","grade":"B","checked_through":"2026-12-08","usage":"按案例拆解合并、分立的关键股东、持股比例与锁定期。案例只用于帮助理解，不直接适用于单独转让数据或软件著作权。","tags":["税屋","并购","资产重组","企业重组","合并","分立","企业所得税"],"publisher":"中诚盈禾，税屋刊载","date":"2026-07-19","related":["M7","M1","V5"]},"R12":{"id":"R12","title":"Goldman Sachs《2026: 3 Themes in Charts》p.34–35","url":"https://www.goldmansachs.com/pdfs/insights/goldman-sachs-research/2026-three-themes-in-charts/TOM-2026-Summary-Redacted.pdf#page=34","date":"2026-12-17","publisher":"研究报告","usage":"2026年12月14日IGV年内约跌5%；12月11日远期市盈率约25倍，春季约22倍。股价与估值不等于企业真实收入或税基。","tags":["软件行业","估值","护城河","AI冲击","IGV"],"kind":"research","grade":"B","checked_through":"2026-12-24"},"R13":{"id":"R13","title":"West Monroe《The New Rules of Enterprise Software & AI Spend》","url":"https://www.westmonroe.com/press-releases/survey-enterprise-ai-spending-surges","date":"2026-11-05","publisher":"行业调查","usage":"AI支出占IT预算超过10%的受访买方比例：2025年23%、2026年74%；两年调查样本并非同一企业面板。买方订阅、用量偏好与卖方预期不同。","tags":["AI预算","订阅","按用量","按成果","软件收费","采购"],"kind":"research","grade":"B","checked_through":"2026-12-24"},"R14":{"id":"R14","title":"Cui等《The Effects of Generative AI on High-Skilled Work》","url":"https://pubsonline.informs.org/doi/10.1287/mnsc.2025.00535","date":"2026-02-27","publisher":"同行评议研究","usage":"4867名开发者三项现场实验，任务完成数平均增加约26%；不是工时减少26%或人员替代率。","tags":["AI编程","生产率","研发效率","随机实验"],"kind":"research","grade":"B","checked_through":"2026-12-24"},"R15":{"id":"R15","title":"METR《Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity》","url":"https://metr.org/Early_2025_AI_Experienced_OS_Devs_Study-paper.pdf","date":"2025-07-10","publisher":"随机实验","usage":"早期2025年、16位开发者、246项熟悉代码库的任务；允许使用AI后平均耗时增加19%。不可外推为全部开发者或当前工具效果。","tags":["研发效率","程序员","工时","METR","随机实验"],"kind":"research","grade":"B","checked_through":"2026-12-24"},"R16":{"id":"R16","title":"METR《We are Changing our Developer Productivity Experiment Design》","url":"https://metr.org/blog/2026-02-24-uplift-update/","date":"2026-02-24","publisher":"研究更新","usage":"研究者解释新实验存在参与选择和多智能体并行工时测量问题，数据不足以可靠量化2026年效率提升。","tags":["METR","研发效率","选择偏差","工时"],"kind":"research","grade":"B","checked_through":"2026-12-24"},"D9":{"id":"D9","title":"工信部《“人工智能+软件”专项行动实施方案》新闻发布会","url":"https://www.miit.gov.cn/xwfb/xwfbh/bxwfbh/art/2026/art_95c0b992336a4cb1b87ec3ccc576a669.html","date":"2026-09-11","publisher":"官方产业信息","usage":"到2028年推广应用目标覆盖2万家规模以上软件企业，是目标而非已经实现的数量。","tags":["人工智能+软件","智能体","产业政策","研发"],"kind":"statistics","grade":"A","checked_through":"2026-12-24"},"D10":{"id":"D10","title":"工信部《2026年上半年工业和信息化发展情况》发布会","url":"https://hca.miit.gov.cn/xwdt/xydt/art/2026/art_07afd3e803384225b75e4907246d3721.html","date":"2026-07-20","publisher":"官方统计","usage":"截至6月底智能算力2185 EFLOPS（FP16），同比177%；东部占55.9%。供给容量不能直接作为企业采购、利润或税源。","tags":["算力","东部","区域","智能算力"],"kind":"statistics","grade":"A","checked_through":"2026-12-24"},"D11":{"id":"D11","title":"财政部《2026年1—11月财政收支情况》","url":"https://gks.mof.gov.cn/tongjishuju/202612/t20261218_4006919.htm","date":"2026-12-18","publisher":"官方统计","usage":"2026年1—11月全国税收收入174121亿元，同比增长5.6%。全国税收统计不能据此归因于AI。","tags":["税收收入","宏观","财政收支","2026年"],"kind":"statistics","grade":"A","checked_through":"2026-12-24"},"D12":{"id":"D12","title":"直真科技《2025年年度报告》p.25–26","url":"https://static.cninfo.com.cn/finalpage/2026-04-29/1225242401.PDF#page=25","date":"2026-04-29","publisher":"上市公司披露","usage":"2025年算力服务折旧与摊销7351.63万元，占公司营业成本40.37%。业务组合改变不代表所有减少的工资都由AI替代。","tags":["直真科技","成本结构","自建算力","折旧","年报"],"kind":"statistics","grade":"A","checked_through":"2026-12-24"},"Y21":{"id":"Y21","title":"2021年软件和信息技术服务业统计公报","url":"https://www.miit.gov.cn/gxsj/tjfx/rjy/art/2022/art_7953d1abafe14f00a1b24e693ef73baa.html","date":"2022-01-21","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入94994亿元、同比17.7%；利润11875亿元、同比7.6%；平均从业809万人，快报。","tags":["软件行业","软件业","行业规模","产业数据"]},"Y22":{"id":"Y22","title":"2022年软件和信息技术服务业统计公报","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2023/art_f1f73a658e3a405eaa99d638edf2983c.html","date":"2023-01-31","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入108126亿元、同比11.2%；利润12648亿元、同比5.7%；快报。","tags":["软件行业","软件业","行业规模","产业数据"]},"Y23":{"id":"Y23","title":"2023年软件业经济运行情况","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2024/art_3cb679c2662d4127af3cc857d7dbff8e.html","date":"2024-01-25","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入123258亿元、同比13.4%；利润14591亿元、同比13.6%；快报。","tags":["软件行业","软件业","行业规模","产业数据"]},"Y24":{"id":"Y24","title":"2024年软件业运行良好","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2025/art_82c3dba8d5f442beb4c49b04fbfd0e33.html","date":"2025-01-26","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入137276亿元、同比10%；利润16953亿元、同比8.7%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M02":{"id":"M02","title":"2026年1—2月份软件业运行情况","url":"https://wap.miit.gov.cn/gxsj/tjfx/rjy/art/2026/art_3bcd054de8664ab1b143a60c65e824da.html","date":"2026-03-31","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入21534亿元、同比11.7%；利润2693亿元、同比7.3%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M03":{"id":"M03","title":"2026年一季度软件业运行情况","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_d1942bc02481488dba51dfd1be72b1ef.html","date":"2026-04-30","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入34920亿元、同比11.6%；利润3894亿元、同比1.0%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M04":{"id":"M04","title":"2026年1—4月份软件业运行情况","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_e38fe37431bc40e8a6bad0c75d06b45b.html","date":"2026-05-29","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入46686亿元、同比10.9%；利润5304亿元、同比2.2%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M05":{"id":"M05","title":"2026年1—5月份软件业运行情况","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_7ecee3ca8eaa489685c7162a18a92fef.html","date":"2026-06-30","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入62451亿元、同比10.3%；利润7173亿元、同比2.2%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M06":{"id":"M06","title":"2026年1—6月份软件业运行情况","url":"https://wap.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_d9504b5e12ef4fce9c86de1d1d0548f9.html","date":"2026-07-30","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入77182亿元、同比9.5%；利润8999亿元、同比1.0%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M07":{"id":"M07","title":"2026年1—7月份软件业运行情况","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_a8dab695db3244a0b48a832e0c3fd906.html","date":"2026-08-31","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入89785亿元、同比9.2%；利润10396亿元、同比1.3%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M08":{"id":"M08","title":"2026年1—8月份软件业运行情况","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_f77c0fabc2f34461b8ce96892998419d.html","date":"2026-09-30","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入102820亿元、同比8.8%；利润11837亿元、同比1.3%。","tags":["软件行业","软件业","行业规模","产业数据"]},"M09":{"id":"M09","title":"2026年前三季度软件业运行情况","url":"https://wap.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_be42334d0a2548398327143b347f6d06.html","date":"2026-10-30","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"收入118031亿元、同比8.4%；利润13300亿元、同比1.6%。","tags":["软件行业","软件业","行业规模","产业数据"]},"NBS26":{"id":"NBS26","title":"国家统计局：2026年三季度国内生产总值初步核算结果","url":"https://www.stats.gov.cn/sj/zxfb/202610/t20261020_1965658.html?jump=true","date":"2026-10-20","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"前三季度信息传输、软件和信息技术服务业增加值58522亿元，按不变价增长10.4%。该行业包含信息传输，并非仅软件。","tags":["软件行业","软件业","行业规模","产业数据","增加值","GDP"]},"NBS25":{"id":"NBS25","title":"国家统计局：2025年国民经济和社会发展统计公报","url":"https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html","date":"2026-02-28","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"软件和信息技术服务业统计分类见注39，与工信部软件业务收入并非同一口径。","tags":["软件行业","软件业","行业规模","产业数据","增加值","GDP"]},"NBS5":{"id":"NBS5","title":"国家统计局：十四五服务业发展成就","url":"https://www.stats.gov.cn/sj/sjjd/202606/t20260604_1963887.html","date":"2026-06-04","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"2021—2025年信息传输、软件和信息技术服务业增加值年均增长13.1%。","tags":["软件行业","软件业","行业规模","产业数据","增加值","GDP"]},"DIG26":{"id":"DIG26","title":"工信部：前三季度我国数字产业发展呈现向优向好态势","url":"https://www.miit.gov.cn/jgsj/yxj/xxfb/art/2026/art_98cf9280367940dc8e4002083ac51281.html","date":"2026-11-24","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"前三季度数字产业收入32.41万亿元、增长14.8%；利润2.78万亿元、增长23.4%；9月底智能算力2592 EFLOPS、增长146%。","tags":["软件行业","软件业","行业规模","产业数据","数字产业","智能算力"]},"STATDEF":{"id":"STATDEF","title":"工信部：2024年软件和信息技术服务业主要指标","url":"https://www.miit.gov.cn/gxsj/tjfx/rjy/art/2025/art_fc4217954bc4415690ae61c6c7802d2d.html","date":"2025-01-26","checked_through":"2026-12-24","grade":"A","kind":"statistics","publisher":"官方统计","usage":"注释说明年报和月报统计范围，年报与月报调查对象不同。用于解释样本与可比口径。","tags":["软件行业","软件业","行业规模","产业数据"]},"YON26":{"id":"YON26","title":"用友网络科技股份有限公司2026年第三季度报告","url":"https://static.cninfo.com.cn/finalpage/2026-10-31/1225648003.PDF","date":"2026-10-31","checked_through":"2026-12-24","grade":"A","kind":"company_filing","publisher":"公司公告","usage":"前三季度归母净亏损12.47亿元，经营现金流净额-9.23亿元；与去年同期归母净亏损13.98亿元比较。","tags":["软件行业","软件业","行业规模","产业数据"]},"DEL26":{"id":"DEL26","title":"德勤：当 SaaS 邂逅智能体（2026年TMT预测）","url":"https://www.deloitte.com/us/en/insights/industry/technology/technology-media-and-telecom-predictions/2026/saas-ai-agents.html","checked_through":"2026-12-24","grade":"B","kind":"research","publisher":"行业研究","usage":"讨论从席位订阅向用量、智能体或成果收费并存。预测不等于实际市场份额。","tags":["软件行业","软件业","行业规模","产业数据","人工智能","智能体","商业模式","定价"]},"DEL27":{"id":"DEL27","title":"德勤：AI-native software companies（2027年TMT预测）","url":"https://www.deloitte.com/global/en/insights/industry/technology/technology-media-and-telecom-predictions/2027/ai-agents-in-enterprise-software.html","checked_through":"2026-12-24","grade":"B","kind":"research","publisher":"行业研究","usage":"受访美国大型组织获得智能体的常见方式：内部自建67%、现有平台57%、大型云平台56%；可多选，不代表全球份额。","tags":["软件行业","软件业","行业规模","产业数据","人工智能","智能体","商业模式","定价"]},"DEL_COST":{"id":"DEL_COST","title":"德勤：The lifecycle economics of AI","url":"https://www.deloitte.com/uk/en/Industries/technology/perspectives/the-lifecycle-economics-of-ai.html","checked_through":"2026-12-24","grade":"B","kind":"research","publisher":"行业研究","usage":"从任务、调用、Token、重试、缓存、工具费用和承诺用量核算AI服务全周期成本。","tags":["软件行业","软件业","行业规模","产业数据","人工智能","智能体","商业模式","定价"]},"P24":{"id":"P24","title":"国家税务总局公告2026年第24号：增值税及附加税费申报表及有关征管事项","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5254020/content.html","date":"2026-12-01","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"新版申报表从2027年起施行，按税款所属期判断；包括业务信息表、主表、销售进项及附加税等明细，首次报送结转上期期末余额。","tags":["增值税申报表","税款所属期","申报","智能预填"]},"P63":{"id":"P63","title":"国家税务总局令第63号：税务行政复议规则","url":"https://fgk.chinatax.gov.cn/zcfgk/c100011/c5253911/content.html","date":"2026-11-24","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"2027年1月1日施行。2026年12月尚未生效；不据此取消现行征管法第88条的要求。","tags":["税务行政复议","复议","清税前置","63号"]},"PCL":{"id":"PCL","title":"中华人民共和国税收征收管理法（2015年修正）","url":"https://fgk.chinatax.gov.cn/zcfgk/c100009/c5195081/content.html","date":"2015-04-24","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"现行法律中第32、52、63、88条涉及滞纳金、追征期限、偷税及纳税争议救济。区分修订草案与生效法律。","tags":["税收征管","征管法","滞纳金","追征","纳税争议","偷税"]},"PINV":{"id":"PINV","title":"国家税务总局公告2024年第11号：推广应用全面数字化电子发票","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5236067/content.html","date":"2024-11-12","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"数电发票与纸质发票法律效力相同；红冲依据用途确认、入账确认和情形，已抵扣须按规定进项转出。","tags":["数电发票","红冲","红字发票","电子发票","开票额度"]},"PDED":{"id":"PDED","title":"国家税务总局公告2018年第28号：企业所得税税前扣除凭证管理办法","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5194804/content.html","date":"2018-06-06","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"税前扣除须证实真实合理相关支出；区分境内应税事项、非应税事项及境外采购的扣除凭证；按规定补换发票。","tags":["税前扣除凭证","发票","补开","换开"]},"P810":{"id":"P810","title":"国务院令第810号：互联网平台企业涉税信息报送规定","url":"https://fgk.chinatax.gov.cn/zcfgk/c100010/c5241238/content.html","date":"2025-06-20","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"平台依法报送主体信息和平台内经营者及从业人员信息。报送不等于新税种或直接核定应纳税额。","tags":["平台经济","涉税信息报送","互联网平台"]},"P15":{"id":"P15","title":"国家税务总局公告2025年第15号：互联网平台企业报送涉税信息有关事项","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5241477/content.html","date":"2025-06-26","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"明确报送范围、收入总额、退款及净额等口径，平台总额为包含增值税的销售款项，不能直接当企业所得税税基。","tags":["平台报送","收入总额","涉税信息"]},"P22":{"id":"P22","title":"国家税务总局等公告2025年第22号：违法互联网平台企业行政处罚有关事项","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5243496/content.html","date":"2025-09-28","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"规定限期改正、严重情形及停业整顿等处置流程；不得通过虚假主体、收入性质转换或分拆收入逃避报送。","tags":["分拆收入","平台处罚","涉税信息"]},"P531":{"id":"P531","title":"工信厅企业函〔2026〕531号：“智赋万企”人工智能赋能中小企业全国行","url":"https://wap.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2026/art_0e15e841adaf44da8a6f8f9e43539d8b.html","date":"2026-12-02","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"2028年底目标：服务不少于2万家中小企业、开发不少于1000个工业智能体、推广不少于1000个场景、人工智能领域专精特新小巨人超过1000家。目标不是已兑现补贴。 文件落款2026-11-04，官网公布2026-12-02。","tags":["智赋万企","工业智能体","中小企业","政策目标"]},"P383":{"id":"P383","title":"工企业函〔2026〕383号：中小企业人工智能应用参考读本（2026年版）","url":"https://www.miit.gov.cn/xwfb/gxdt/sjdt/art/2026/art_ddb02ef652214ee1b6d94df2d2195b23.html","date":"2026-12-02","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"工信部组织编制中小企业人工智能场景、实施路径和注意事项参考读本；并非补贴资格文件。 文件落款2026-11-27，官网公布2026-12-02。","tags":["中小企业","AI应用","参考读本","实施路径"]},"PAI":{"id":"PAI","title":"生成式人工智能服务管理暂行办法","url":"https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm","date":"2023-07-13","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"适用于向境内公众提供生成式人工智能内容服务。未向公众提供服务的内部研发应用不适用该办法，但仍须遵守其他法律法规。","tags":["生成式人工智能","人工智能合规","公开服务"]},"PLABEL":{"id":"PLABEL","title":"人工智能生成合成内容标识办法","url":"https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm","date":"2025-03-14","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"适用场景中的显式和隐式标识、传播平台核验、用户责任等要求；不得恶意删除篡改标识。","tags":["AI标识","生成合成内容","显式标识","隐式标识"]},"PAC14":{"id":"PAC14","title":"财政部：企业会计准则第14号——收入","url":"https://kjs.mof.gov.cn/zt/kjzzss/kuaijizhunzeshishi/201709/t20170907_2694006.htm","date":"2017-07-19","publisher":"官方原文","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"以客户取得控制权为核心；识别履约义务、确定交易价格、分摊及确认；涉及可变对价、主要责任人和代理人。分批适用日期看印发通知。","tags":["收入确认","合同负债","可变对价","履约义务","总额法","净额法"]},"WAGE25":{"id":"WAGE25","title":"国家统计局：2025年城镇单位就业人员年平均工资","url":"https://www.stats.gov.cn/sj/zxfbhjd/202605/t20260515_1963707.html","date":"2026-05-15","checked_through":"2026-12-24","grade":"A","kind":"statistics","usage":"信息传输、软件和信息技术服务业：非私营248752元、私营128166元、规上企业242019元；统计范围不同。","tags":["工资","从业人员","就业","平均工资"]},"P63EX":{"id":"P63EX","title":"税务总局：新修订的税务行政复议规则解读","url":"https://fgk.chinatax.gov.cn/zcfgk/c100015/c5253909/content.html","date":"2026-11-24","checked_through":"2026-12-24","grade":"A","kind":"official_guidance","usage":"解读第63号令；2027年1月1日施行。","tags":["复议","新规"]},"P24LIST":{"id":"P24LIST","title":"国家税务总局政策法规库：最新文件索引","url":"https://fgk.chinatax.gov.cn/zcfgk/c100027/list.html","date":"2026-12-24","checked_through":"2026-12-24","grade":"A","kind":"official_guidance","usage":"官方动态索引。最新文件以其原文和生效日期为准；此链接不代表已逐份核验索引所有内容。","tags":["政策更新","最新政策","税务法规"]},"RDEX":{"id":"RDEX","title":"国家统计局：2025年科技经费投入公报解读","url":"https://www.stats.gov.cn/sj/sjjd/202610/t20261016_1965511.html","date":"2026-10-16","checked_through":"2026-12-24","grade":"A","kind":"statistics","usage":"企业研发30394.4亿元，占全社会77.4%；财政科技支出13184.5亿元。","tags":["研发经费","研发强度","财政科技支出"]},"PSMALL":{"id":"PSMALL","title":"财政部 税务总局公告2023年第12号：进一步支持小微企业和个体工商户发展有关税费政策","url":"https://fgk.chinatax.gov.cn/zcfgk/c102416/c5210453/content.html","date":"2023-08-02","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"符合小型微利企业条件时，按25%计入应税所得并按20%税率缴纳；另有六税两费政策。必须核应税所得额、从业人数、资产总额及非限制禁止行业。","tags":["小型微利企业","小微企业","六税两费","5%"],"publisher":"官方原文"},"PRDPRE":{"id":"PRDPRE","title":"国家税务总局 财政部公告2023年第11号：优化预缴申报享受研发费用加计扣除政策","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5209840/content.html","date":"2023-06-21","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"可选择7月预缴时享受上半年研发加计、10月享受前三季度研发加计或年度汇缴；按当期准确归集、填表并留存备查。","tags":["研发加计预缴","预缴申报","A107012"],"publisher":"官方原文"},"PHI":{"id":"PHI","title":"科技部 财政部 税务总局：高新技术企业认定管理工作指引（国科发火〔2016〕195号）","url":"https://fgk.chinatax.gov.cn/zcfgk/c100013/c5207587/content.html","date":"2016-06-22","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"高新认定指标及申请管理工作参照认定办法与工作指引，不与软件企业条件互认。","tags":["高新技术企业","高新认定","高企"],"publisher":"官方原文"},"PHITAX":{"id":"PHITAX","title":"国家税务总局：实施高新技术企业所得税优惠有关问题","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5194742/content.html","date":"2017-06-19","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"高新技术企业从证书注明发证时间所在年度起申报享受优惠，按规定处理资格复核及资料备查。","tags":["高新技术企业","高企优惠","税率"],"publisher":"官方原文"},"PEITFORM":{"id":"PEITFORM","title":"国家税务总局公告2025年第1号：优化企业所得税年度纳税申报表","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5237968/content.html","date":"2025-01-08","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"年度申报表涉及主表A100000、纳税调整A105000、研发A107012、高企A107041、软件及集成电路A107042等；具体报告所属年度按最新官方表样核实。","tags":["汇算清缴","企业所得税申报表","A107042","A107012"],"publisher":"官方原文"},"PVATN":{"id":"PVATN","title":"国家税务总局公告2026年第4号：增值税法施行后有关税收征管事项","url":"https://fgk.chinatax.gov.cn/zcfgk/c100012/c5247426/content.html","date":"2026-01-30","checked_through":"2026-12-24","grade":"A","kind":"official","usage":"延续小规模相关起征点、减按1%征收等征管口径，明确自然人特定应税交易和放弃减税开具专用发票。","tags":["小规模纳税人","增值税起征点","1%征收率"],"publisher":"官方原文"}},"policies":{"V1":{"source_id":"V1","announced_or_issued":"2024-12-25","effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"增值税法第六条：雇员工资薪金服务不属于应税交易；一般计税凭合格进项抵扣。场景参数不代替定性。","checked_through":"2026-12-24"},"V2":{"source_id":"V2","announced_or_issued":"2025-12-25","effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"实施条例：境内消费、跨境零税率、扣税凭证以及长期资产混合用途。","checked_through":"2026-12-24"},"V3":{"source_id":"V3","announced_or_issued":null,"effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial"],"summary":"按服务和无形资产具体范围定性，算力合同不得只按合同名或平台类型选税率。","checked_through":"2026-12-24"},"V4":{"source_id":"V4","announced_or_issued":"2026-01-30","effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["industrial","lifecycle"],"summary":"第五条（四）衔接合格软件产品现行即征即退；不同优惠事项可有不同期限。","checked_through":"2026-12-24"},"V5":{"source_id":"V5","announced_or_issued":null,"effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"境外购进以完税凭证抵扣还需合同及证明；业务包重组及预收分期服务有专门规则。","checked_through":"2026-12-24"},"V7":{"source_id":"V7","announced_or_issued":null,"effective_from":"2025-09-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"符合条件的软件和信息技术服务业一般纳税人可申请期末留抵退税，不等于当期全额现金收回。"},"V8":{"source_id":"V8","announced_or_issued":"2026-08-27","effective_from":"2026-09-01","effective_to":null,"area":"全国","category":"财税","tracks":["lifecycle"],"summary":"有偿股权转让（不含有价证券）对应进项不抵；符合条件且不直接挂钩销售的财政补贴按规定可抵对应进项。留意过渡期。","checked_through":"2026-12-24"},"V9":{"source_id":"V9","announced_or_issued":null,"effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial"],"summary":"混合用途单项长期资产以500万元原值分档；专用于不允许抵扣用途不套用混合用途规则。"},"V10":{"source_id":"V10","announced_or_issued":null,"effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial"],"summary":"向境外单位销售、完全在境外消费的列名软件等服务按规定适用政策，结合实际接受方和手续。"},"V11":{"source_id":"V11","announced_or_issued":null,"effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial"],"summary":"出口退免税申报和备案程序；引用时同时查政策实体条件。"},"V12":{"source_id":"V12","announced_or_issued":"2021-08-24","effective_from":"2021-09-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial"],"summary":"即征即退的退税额不属于城建税计税依据的直接减免；与期末留抵退税处理不同。"},"V13":{"source_id":"V13","announced_or_issued":null,"effective_from":"2011-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["industrial"],"summary":"财税〔2011〕100号。自2026年起必须结合第10号公告核验现行有效条款，原文历史税率不是现行税率。","checked_through":"2026-12-24"},"T3":{"source_id":"T3","announced_or_issued":null,"effective_from":"2020-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["industrial","lifecycle"],"summary":"优惠由获利年度起算；国家鼓励软件企业与重点软件企业分别适用条件，不能把所得税优惠率直接相乘。","checked_through":"2026-12-24"},"T4":{"source_id":"T4","announced_or_issued":null,"effective_from":"2020-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"国家鼓励软件企业资格涉及人员、研发、境内研发和收入构成，年度逐项检查。","checked_through":"2026-12-24"},"T6":{"source_id":"T6","announced_or_issued":null,"effective_from":"2023-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"符合范围的费用化研发支出按规定100%加计；资本化按成本200%税前摊销；不是行业普遍发放现金。","checked_through":"2026-12-24"},"T9":{"source_id":"T9","announced_or_issued":null,"effective_from":"2018-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["lifecycle"],"summary":"符合条件的高新技术企业或科技型中小企业对应合格亏损最长结转10年。","checked_through":"2026-12-24"},"T13":{"source_id":"T13","announced_or_issued":null,"effective_from":"2023-01-01","effective_to":"2027-12-31","area":"全国","category":"财税","tracks":["lifecycle"],"summary":"延续初创科技型企业资格条件；投资者优惠还需结合其他适用条款，注意期限。"},"M1":{"source_id":"M1","announced_or_issued":null,"effective_from":"2008-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["lifecycle"],"summary":"企业重组普通/特殊税务处理。原收购比例须结合后续109号调整。"},"M2":{"source_id":"M2","announced_or_issued":null,"effective_from":"2014-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["lifecycle"],"summary":"股权或资产收购特殊性处理的50%收购比例仅是部分条件，另查对价、经营与申报。"},"M3":{"source_id":"M3","announced_or_issued":null,"effective_from":"2024-01-01","effective_to":null,"area":"全国","category":"会计","tracks":["lifecycle"],"summary":"数据资源入表不自动产生所得税计税基础，区分会计、评估与税务。"},"M6":{"source_id":"M6","announced_or_issued":null,"effective_from":"2024-03-22","effective_to":null,"area":"全国","category":"监管","tracks":["saas","lifecycle"],"summary":"跨境数据按场景识别合规路径，数据能出境不等于利润税基随之变更。"},"I5":{"source_id":"I5","announced_or_issued":null,"effective_from":null,"effective_to":null,"area":"全国","category":"金融","tracks":["industrial","lifecycle"],"summary":"政府投资基金指导意见：投资资本、补贴和税收支出分别核算。"},"I7":{"source_id":"I7","announced_or_issued":null,"effective_from":null,"effective_to":null,"area":"上海","category":"财政","tracks":["saas","industrial","lifecycle"],"summary":"上海2026年度券类申报通知；历史批次仅供研究，不代表仍开放或全国通用。"},"I8":{"source_id":"I8","announced_or_issued":"2025-12-26","effective_from":null,"effective_to":null,"area":"全国","category":"金融","tracks":["industrial","lifecycle"],"summary":"国家创业投资引导基金启动和区域安排，不能用已设立推断政策增量效果。"},"I9":{"source_id":"I9","announced_or_issued":null,"effective_from":null,"effective_to":null,"area":"全国","category":"监管","tracks":["saas","industrial","lifecycle"],"summary":"产业支持须核查公平竞争审查，注意不得不当绑定指定供应商。"},"T1":{"source_id":"T1","announced_or_issued":null,"effective_from":null,"effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"企业所得税一般税率25%；高新技术企业税率和税前扣除依相应条款及条件，作为长期法制背景。","checked_through":"2026-12-24"},"T2":{"source_id":"T2","announced_or_issued":null,"effective_from":null,"effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"居民综合所得适用3%至45%超额累进税率，工资个税不是雇主的增值税进项。"},"T7":{"source_id":"T7","announced_or_issued":null,"effective_from":"2017-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"按研发活动和费用性质归集；共享算力需区分研发和经营，纯算力外购不自动成为委托研发。"},"T10":{"source_id":"T10","announced_or_issued":null,"effective_from":"2011-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["lifecycle"],"summary":"专项用途财政资金符合条件可作不征税收入；相关支出不得扣除，不能重复取得加计税益。"},"T14":{"source_id":"T14","announced_or_issued":null,"effective_from":null,"effective_to":null,"area":"全国","category":"财税","tracks":["lifecycle"],"summary":"技术转让所得优惠按权属、转让方式、合同及条件核验；一般企业的合格所得门槛不能套用到所有地方试点或普通软件销售。"},"T15":{"source_id":"T15","announced_or_issued":null,"effective_from":"2017-05-01","effective_to":null,"area":"全国","category":"监管","tracks":["saas","lifecycle"],"summary":"关联交易审价格与实际价值贡献；围绕模型、IP、数据及关联劳务保留证据。"},"M4":{"source_id":"M4","announced_or_issued":null,"effective_from":"2021-11-01","effective_to":null,"area":"全国","category":"监管","tracks":["saas","lifecycle"],"summary":"因合并等接收个人信息时核查接收人告知与原目的要求，不将并购合同当第三方数据许可。"},"M7":{"source_id":"M7","announced_or_issued":null,"effective_from":"2026-01-02","effective_to":null,"area":"全国","category":"财税","tracks":["lifecycle"],"summary":"适用于重组日在2026年1月1日以后的业务。合并或分立可在满足规则时按对应部分分别适用一般性与特殊性处理；另核关键股东与12个月转让限制。"},"P24":{"source_id":"P24","announced_or_issued":"2026-12-01","effective_from":"2027-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"新版申报表从2027年起施行，按税款所属期判断；包括业务信息表、主表、销售进项及附加税等明细，首次报送结转上期期末余额。","checked_through":"2026-12-24"},"P63":{"source_id":"P63","announced_or_issued":"2026-11-24","effective_from":"2027-01-01","effective_to":null,"area":"全国","category":"征管","tracks":["saas","industrial","lifecycle"],"summary":"2027年1月1日施行。2026年12月尚未生效；不据此取消现行征管法第88条的要求。","checked_through":"2026-12-24"},"PCL":{"source_id":"PCL","announced_or_issued":"2015-04-24","effective_from":"2015-04-24","effective_to":null,"area":"全国","category":"征管","tracks":["saas","industrial","lifecycle"],"summary":"现行法律中第32、52、63、88条涉及滞纳金、追征期限、偷税及纳税争议救济。区分修订草案与生效法律。","checked_through":"2026-12-24"},"PINV":{"source_id":"PINV","announced_or_issued":"2024-11-12","effective_from":"2024-12-01","effective_to":null,"area":"全国","category":"征管","tracks":["saas","industrial","lifecycle"],"summary":"数电发票与纸质发票法律效力相同；红冲依据用途确认、入账确认和情形，已抵扣须按规定进项转出。","checked_through":"2026-12-24"},"PDED":{"source_id":"PDED","announced_or_issued":"2018-06-06","effective_from":"2018-07-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"税前扣除须证实真实合理相关支出；区分境内应税事项、非应税事项及境外采购的扣除凭证；按规定补换发票。","checked_through":"2026-12-24"},"P810":{"source_id":"P810","announced_or_issued":"2025-06-20","effective_from":"2025-06-20","effective_to":null,"area":"全国","category":"征管","tracks":["saas","industrial","lifecycle"],"summary":"平台依法报送主体信息和平台内经营者及从业人员信息。报送不等于新税种或直接核定应纳税额。","checked_through":"2026-12-24"},"P15":{"source_id":"P15","announced_or_issued":"2025-06-26","effective_from":"2025-06-26","effective_to":null,"area":"全国","category":"征管","tracks":["saas","industrial","lifecycle"],"summary":"明确报送范围、收入总额、退款及净额等口径，平台总额为包含增值税的销售款项，不能直接当企业所得税税基。","checked_through":"2026-12-24"},"P22":{"source_id":"P22","announced_or_issued":"2025-09-28","effective_from":"2025-09-28","effective_to":null,"area":"全国","category":"征管","tracks":["saas","industrial","lifecycle"],"summary":"规定限期改正、严重情形及停业整顿等处置流程；不得通过虚假主体、收入性质转换或分拆收入逃避报送。","checked_through":"2026-12-24"},"P531":{"source_id":"P531","announced_or_issued":"2026-12-02","effective_from":null,"effective_to":null,"area":"全国","category":"产业政策","tracks":["saas","industrial","lifecycle"],"summary":"2028年底目标：服务不少于2万家中小企业、开发不少于1000个工业智能体、推广不少于1000个场景、人工智能领域专精特新小巨人超过1000家。目标不是已兑现补贴。","checked_through":"2026-12-24"},"P383":{"source_id":"P383","announced_or_issued":"2026-12-02","effective_from":null,"effective_to":null,"area":"全国","category":"产业政策","tracks":["saas","industrial","lifecycle"],"summary":"工信部组织编制中小企业人工智能场景、实施路径和注意事项参考读本；并非补贴资格文件。","checked_through":"2026-12-24"},"PAI":{"source_id":"PAI","announced_or_issued":"2023-07-13","effective_from":"2023-08-15","effective_to":null,"area":"全国","category":"监管","tracks":["saas","industrial","lifecycle"],"summary":"适用于向境内公众提供生成式人工智能内容服务。未向公众提供服务的内部研发应用不适用该办法，但仍须遵守其他法律法规。","checked_through":"2026-12-24"},"PLABEL":{"source_id":"PLABEL","announced_or_issued":"2025-03-14","effective_from":"2025-09-01","effective_to":null,"area":"全国","category":"监管","tracks":["saas","industrial","lifecycle"],"summary":"适用场景中的显式和隐式标识、传播平台核验、用户责任等要求；不得恶意删除篡改标识。","checked_through":"2026-12-24"},"PAC14":{"source_id":"PAC14","announced_or_issued":"2017-07-19","effective_from":null,"effective_to":null,"area":"全国","category":"会计","tracks":["saas","industrial","lifecycle"],"summary":"以客户取得控制权为核心；识别履约义务、确定交易价格、分摊及确认；涉及可变对价、主要责任人和代理人。分批适用日期看印发通知。","checked_through":"2026-12-24"},"PSMALL":{"source_id":"PSMALL","announced_or_issued":"2023-08-02","effective_from":"2023-01-01","effective_to":"2027-12-31","area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"符合小型微利企业条件时，按25%计入应税所得并按20%税率缴纳；另有六税两费政策。必须核应税所得额、从业人数、资产总额及非限制禁止行业。","checked_through":"2026-12-24"},"PRDPRE":{"source_id":"PRDPRE","announced_or_issued":"2023-06-21","effective_from":"2023-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"可选择7月预缴时享受上半年研发加计、10月享受前三季度研发加计或年度汇缴；按当期准确归集、填表并留存备查。","checked_through":"2026-12-24"},"PHI":{"source_id":"PHI","announced_or_issued":"2016-06-22","effective_from":"2016-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"高新认定指标及申请管理工作参照认定办法与工作指引，不与软件企业条件互认。","checked_through":"2026-12-24"},"PHITAX":{"source_id":"PHITAX","announced_or_issued":"2017-06-19","effective_from":null,"effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"高新技术企业从证书注明发证时间所在年度起申报享受优惠，按规定处理资格复核及资料备查。","checked_through":"2026-12-24"},"PEITFORM":{"source_id":"PEITFORM","announced_or_issued":"2025-01-08","effective_from":null,"effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"年度申报表涉及主表A100000、纳税调整A105000、研发A107012、高企A107041、软件及集成电路A107042等；具体报告所属年度按最新官方表样核实。","checked_through":"2026-12-24"},"PVATN":{"source_id":"PVATN","announced_or_issued":"2026-01-30","effective_from":"2026-01-01","effective_to":null,"area":"全国","category":"财税","tracks":["saas","industrial","lifecycle"],"summary":"延续小规模相关起征点、减按1%征收等征管口径，明确自然人特定应税交易和放弃减税开具专用发票。","checked_through":"2026-12-24"}},"gates":[["赛道确认","是否确认赛道、研究问题、地区与观察期？"],["供应链确认","是否确认链条覆盖关键投入、模型/数据及终端客户？"],["技术依赖确认","哪些依赖有证据？没有量化证据的环节是否保留为待核？"],["政策图谱确认","是否逐项核对文号、条款、有效期、可比组及属地？"],["机制确认","是否确认传导方向可能双向、对照条件和可检验假说？"],["选题池确认","请选择1至3项继续；文献查新没有完成时保持待核。"],["可行性确认","是否完成数据、识别、时限/伦理与查新复核？"],["定稿确认","是否确认研究设计？未通过双筛的设计只能作为探索稿。"]],"queries":{"saas":{"CNKI":"(\"研发费用加计扣除\" OR \"增值税\" OR \"税收激励\" OR \"财政补贴\") AND (\"云算力\" OR \"软件订阅\" OR \"大模型推理\" OR \"软件和信息技术服务\")","Web_of_Science":"TS=((\"R&D tax incentive*\" OR \"value added tax\" OR \"public subsidy\") AND (\"cloud computing\" OR \"SaaS\" OR \"generative AI inference\"))","status":"not_executed","review_steps":["记录数据库、检索日、检索式与命中量；中英双检。","用DOI去重，按摘要和全文复核处理变量、样本及方法，不把零命中当作查新通过。","将检索记录、可用数据与识别证据填入G6；平台不会自动登录付费数据库。"]},"industrial":{"CNKI":"(\"研发费用加计扣除\" OR \"增值税\" OR \"税收激励\" OR \"财政补贴\") AND (\"工业软件\" OR \"嵌入式软件\" OR \"控制软件\")","Web_of_Science":"TS=((\"R&D tax incentive*\" OR \"value added tax\" OR \"public subsidy\") AND (\"industrial software\" OR \"embedded software\" OR \"CAD\"))","status":"not_executed","review_steps":["记录数据库、检索日、检索式与命中量；中英双检。","用DOI去重，按摘要和全文复核处理变量、样本及方法，不把零命中当作查新通过。","将检索记录、可用数据与识别证据填入G6；平台不会自动登录付费数据库。"]},"lifecycle":{"CNKI":"(\"研发费用加计扣除\" OR \"增值税\" OR \"税收激励\" OR \"财政补贴\") AND (\"软件企业\" OR \"数据资产\" OR \"政府投资基金\" OR \"轻资产并购\")","Web_of_Science":"TS=((\"R&D tax incentive*\" OR \"value added tax\" OR \"public subsidy\") AND (\"software firms\" OR \"data assets\" OR \"venture capital\" OR \"intangibles\"))","status":"not_executed","review_steps":["记录数据库、检索日、检索式与命中量；中英双检。","用DOI去重，按摘要和全文复核处理变量、样本及方法，不把零命中当作查新通过。","将检索记录、可用数据与识别证据填入G6；平台不会自动登录付费数据库。"]}}};

const {sector, sources, policies, gates, queries} = data;
const example = "软件企业用外购算力替代部分用工，会怎样改变企业和供应链的增值税负担？";
const snapshot = sector.verified_through;
const isShuiwu = s => s?.kind?.startsWith('shui5_') || false;
const sourceType = s => ({official:'官方文件或资料',official_guidance:'官方办税解读',shui5_index:'税屋 · 历史汇编',shui5_reprint:'税屋 · 文件转载',shui5_analysis:'税屋 · 实务解读'})[s?.kind] || '行业与研究参考';
function searchSources(query='',type='all') {
 const term=query.trim().toLowerCase().normalize('NFKC');
 const ids=Object.keys(sources).filter(id=>{
  const s=sources[id], shui=isShuiwu(s), official=s.kind==='official'||s.kind==='official_guidance';
  if(type==='shuiwu'&&!shui||type==='official'&&!official||type==='research'&&(shui||official))return false;
  const hay=[id,s.title,s.publisher,...(s.tags||[]),sourceType(s),s.usage,policies[id]?.summary].filter(Boolean).join(' ').toLowerCase().normalize('NFKC');
  return !term||term.split(/\s+/).every(k=>hay.includes(k));
 });
 return ids.sort((a,b)=>Number(isShuiwu(sources[a]))-Number(isShuiwu(sources[b]))||Number(Boolean(sources[b].date))-Number(Boolean(sources[a].date)));
}
const statusLabel = {unknown:'待核验',verified:'我已核验',failed:'未通过'};
const labels = {data:'核心数据',identification:'识别策略',deadline_ethics:'时限和数据授权',novelty:'文献查新'};
function create(question, track, jurisdiction, asOf) {
  question=question.trim(); jurisdiction=jurisdiction.trim();
  if (!question || question.length>800 || !Object.hasOwn(sector.tracks,track) || !jurisdiction || jurisdiction.length>60 || !/^\d{4}-\d\d-\d\d$/.test(asOf)) throw Error('请填写研究问题、赛道、地区和日期。');
  return {schema:1, question, track, jurisdiction, asOf, gate:0, revision:0, complete:false, chosen:[], checks:{}, audit:[], supplements:{}, customTopics:[]};
}
function policyState(p,state) {
  if (p.area!=='全国' && p.area!==state.jurisdiction) return '地区不适用';
  if (p.announced_or_issued && state.asOf<p.announced_or_issued && p.checked_through) return '该日尚未发文';
  if (p.effective_from && state.asOf<p.effective_from) return '尚未生效';
  if (p.effective_to && state.asOf>p.effective_to) return '已到期';
  if (state.asOf>(p.checked_through||snapshot)) return '超出证据快照';
  if (p.announced_or_issued && state.asOf<p.announced_or_issued) return '该日尚未发文';
  if (!p.effective_from) return '背景或历史批次';
  return '快照内，仍需核对资格';
}
function topicPool(project) {
  const w=Object.values(sector.score_weights);
  const supplied=sector.topics.filter(t=>t.tracks.includes(project.track)).map(t=>({...t,
    score:Math.round(200*t.scores.reduce((s,v,i)=>s+v*w[i],0))/10,
    relevance:[t.type,...t.variables,...t.outcomes].filter(x=>project.question.includes(x)).length
  })).sort((a,b)=>b.relevance-a.relevance||b.score-a.score||a.id.localeCompare(b.id));
  return [...supplied,...(project.customTopics||[])];
}
function supplement(state,text) {
  if(!state||!Number.isInteger(state.gate))throw Error('未找到当前关口。');
  const value=String(text??'').trim();
  if(value.length>1800)throw Error('每个关口的补充不超过 1800 字。');
  return {...state,supplements:{...(state.supplements||{}),[state.gate]:value}};
}
function back(state) {
  if(!state || (!state.complete&&state.gate===0))throw Error('已经是第一关。');
  const gate=state.complete?7:state.gate-1;
  return {...state,gate,complete:false,revision:state.revision+1,
    audit:[...state.audit,{gate,action:'return',at:new Date().toISOString()}]};
}
function addTopic(state,title,context) {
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
function review(checks={}) {
  const vals=Object.keys(labels).map(k=>checks[k]||'unknown');
  return vals.includes('failed')?'未通过，排除':vals.includes('unknown')?'仅探索，待核验':'用户已确认，非系统独立验证';
}
function confirm(state,input={}) {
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
function plans(state) {
  const byId=new Map(topicPool(state).map(t=>[t.id,t]));
  return state.chosen.filter(id=>byId.has(id)).map(id=>({...byId.get(id),result:review(state.checks?.[id])}));
}
function calculate({sales,wages,other,output,compute,rate,share,salesDelta}) {
  const values=[sales,wages,other,output,compute,rate,share,salesDelta];
  if(values.some(x=>typeof x!=='number'||!Number.isFinite(x)||Math.abs(x)>1e9)||values.slice(0,7).some(x=>x<0)||sales+salesDelta<0||[output,rate,share].some(x=>x>100)||compute>wages) throw Error('请输入有效数字；百分比为 0–100，等额替代金额不得超过原工资。');
  const credit=compute*rate/100*share/100;
  const b=sales*output/100-other,a=(sales+salesDelta)*output/100-other-credit;
  return {base:Math.max(0,b),alt:Math.max(0,a),delta:Math.max(0,a)-Math.max(0,b),credit,
    retainedBefore:Math.max(0,-b),retainedAfter:Math.max(0,-a),
    upstream:salesDelta===0&&share===100&&b>=0&&a>=0?credit:null};
}
const safe=s=>String(s).replace(/[&<>\r\n]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\r':' ','\n':' '}[c]));
function toMarkdown(state) {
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

const entries = [
 ['vat-switch','工资换算力：企业税与全链税',['算力替代','工资换','劳动力替代','替代用工','算力换','算力','用工','供应链','增值税','进项'],
 '雇员工资薪金没有增值税进项；外购算力形成合规可抵进项时，软件企业本环节应纳增值税可能下降，但国内完整抵扣链条的净税额不一定下降。',
 ['例：未税收入 1,000 万元、销项税率 6%、其他进项 12 万元。本环节原应纳 48 万元；以 200 万元、税率 6%且全额及时可抵的算力替代等额工资，新增 12 万元进项，应纳额降到 36 万元。','若终端消费和税率不变、该进项足额及时抵扣、全链无本例排除的退款与断链，上游增加 12 万元，全链净税额不变。销售增量达 200 万元时，本环节回到 48 万元。','区分法定应纳额、现金缴退和最终经济负担；6%只是示例假设。'],['V1','V2'],['如果算力进项只能抵扣一半呢？','软件产品即征即退和留抵退税有什么区别？']],
 ['input','算力发票能否抵扣',['能抵扣','进项抵扣','进项不能','发票','不可抵','抵掉','一半','抵扣','算力采购','云服务'],
 '要区分进项从来不能抵、暂时未抵和已产生期末留抵，不能把三者当成同一项成本。',
 ['一般计税企业要核对纳税人身份、真实交易、税目税率、合规凭证和采购用途；并非所有云/API合同都是同一税目。','符合条件但本期未抵足，可能延后抵扣或符合条件后申请留抵退税，不等于立即获得现金；永久不能抵扣的税才可能进入成本。','沿用标准算例，若 12 万元算力进项当期只能抵 6 万元，软件企业当期应纳为 42 万元；其余 6 万元能否在以后抵扣须另判。'],['V1','V2','V3','V5','V7'],['境外模型 API 的进项怎么抵扣？','自建算力的长期资产混合用途怎么处理？']],
 ['product','软件产品即征即退',['即征即退','超税负','3%','百分之三','软件退税','软件产品退税','退税条件'],
 '合格软件产品可能适用超实际税负 3%部分即征即退；不是任何软件企业、SaaS或 API 都按 3%纳税。',
 ['先确认是否属于符合条件的软件产品及一般纳税人，再核验销售、进项和合格产品相关留存材料。','2026年第10号公告接续了财税〔2011〕100号的现行有效优惠。独立云服务、订阅或维护，不能只凭“软件”名称自动纳入。','退税额和本环节毛缴额可以一同下降，退税后净缴额不变；其现金时点、上游净收入和附加税费仍可能变化。'],['V4','V6','V12','V13'],['留抵退税与即征即退有什么区别？','SaaS 和软件许可证怎样区分税目？']],
 ['credit','期末留抵与退税',['留抵退税','留抵','退还进项','留抵额'],
 '留抵是当期允许抵扣的进项超过可抵销项产生的余额，不等于税务机关当期把余额全退给企业。',
 ['部分符合条件的软件和信息技术服务业一般纳税人可按月申请，但看业务销售额占比、信用及其他适用条件。','按政策计算可退额，核对进项构成比例和已退记录；与针对合格软件产品的即征即退分开。'],['V1','V2','V7'],['预收一年的 SaaS 订阅款，增值税什么时候缴？']],
 ['classification','软件许可、订阅与算力供给',['税率','6%','13%','税目','saas','软件许可','许可证','订阅','api','定制软件'],
 '先看合同交付的交易，再看税率。常见自行销售软件产品按货物税目、符合信息技术服务范围的交易按服务；不能只用“软件公司”“云”“API”定性。',
 ['核对交付权利、是否取得软件副本或仅访问、收费方式、是否独立销售，以及同一项交易是否有多项业务。','2026年第13号公告对随软件产品销售同时提供的安装、维护、培训等有专门口径；独立交付的后续服务不能直接沿用。'],['V1','V3','V5','V13','V14'],['软件产品即征即退的适用范围是什么？']],
 ['advance','SaaS 预收款的纳税时点',['预收','提前收款','确认收入','税务时点','纳税义务','先收款'],
 '先收款再分期或分次提供服务时，适用第13号公告规定的按实际首次提供服务日与合同约定日孰先，并就收到的全部价款申报；还要核实开票等其他事实。',
 ['例如按6%税率、先收不含税年款120万元且满足该条时，对对应已收价款申报7.2万元销项；会计上分月确认不自动等于税务上分月申报。'],['V1','V2','V5'],['留抵退税能缓解 SaaS 的现金占用吗？']],
 ['overseas','跨境 API 与软件服务',['境外','跨境','海外','出口','扣缴','零税率','进口服务'],
 '买境外模型和向境外客户卖软件是两类交易，须分别判断中国增值税扣缴、抵扣和出口适用规则。',
 ['境内购买境外服务时，先判是否境内应税交易；凭完税凭证抵扣一般还要书面合同、付款证明及境外对账单或发票。','出口零税率不是“外币到账即享受”。逐项验证服务是否列名、实际接受方、是否完全在境外消费及申报材料。'],['V1','V2','V5','V10','V11'],['数据跨境与转让定价需要核对什么？']],
 ['assets','服务器与混合用途进项',['服务器','gpu','混合用途','长期资产','五百万元','500万元','固定资产','自建算力'],
 '自建设备与外租算力要分开。先识别是否为自有长期资产，以及是否同时用于一般计税与不得抵扣用途。',
 ['2026年实施条例和第15号公告对符合混合用途的单项长期资产按原值500万元分档；超过门槛的通常先抵扣再按规定调整。专用于不允许抵扣的项目不按混合用途处理。','设备购置的增值税进项，与企业所得税折旧、研发加计归集的时间与口径不是一回事。'],['V2','V5','V9','T1','V14'],['训练算力能否计入研发加计扣除？']],
 ['rd','研发费用加计扣除与算力归集',['加计扣除','研发费用','研发算力','训练','推理','研发支出','研发项目','200%'],
 '合格研发活动的费用化支出通常按100%加计，形成无形资产的按成本200%税前摊销。训练或推理只是用途标签，不自动成为合格研发费用。',
 ['区分研发、商业化后日常推理、例行运维；工资、设备折旧、外购计算服务及委托研发须按适用类别分别核验。','保留立项、里程碑、合同、发票、算力日志及分摊表。无法合理划分的部分不能按比例想当然填报。','亏损企业的加计扣除通常不会当期换成等额现金。'],['T1','T6','T7','T8','T9'],['亏损期的初创企业适合补贴还是税收优惠？']],
 ['income','软件企业所得税及定期减免',['企业所得税','两免三减半','五免','获利年度','高新技术','软件企业资格','所得税优惠','15%','25%'],
 '一般企业所得税率为25%；符合条件的高新技术企业、国家鼓励的合格软件企业及重点软件企业可能适用不同优惠，不能直接叠乘。',
 ['国家鼓励的软件企业通常自获利年度起前两年免征、后续三年按法定税率减半；重点软件企业另有类别和清单条件。','按年度核人员、研发、收入比例、起算年度和资格；从业务属于软件行业不能推出满足优惠条件。'],['T1','T3','T4','T5','T16'],['获利年度怎么确定，优惠到期能不能做事件研究？']],
 ['life','企业生命周期与财政工具',['生命周期','种子','初创','亏损','补贴','政府投资基金','引导基金','融资','财政支持','算力券'],
 '融资约束和应税利润决定工具是否能在当期发挥作用。亏损期税收扣除通常不是即时现金；补贴和股权基金也不是同一种支出。',
 ['概念验证期优先看研发经费、里程碑拨款或耐心资本；盈利扩张期再衡量可兑现的研发加计与税率优惠；退出期评估资产税基与基金回款。','地方算力券须核实属地、当期批次、资格与窗口；政府投资基金应看企业出资、实缴、治理和退出，并区分新增创新和替代原有采购。'],['T6','T9','T10','I5','I6','I7','I8','I10'],['上海算力券现在还可以申请吗？']],
 ['shanghai','上海算力券：公开批次不是当前窗口',['上海算力券','上海','申报','模型券','token券','语料券','模塑申城'],
 '库中有上海2026年度“模塑申城”工程通知，包含算力券、模型券（Token券）和语料券。它是历史批次证据，不能由此认定今天还可申报。',
 ['核对上海市经信委最新有效公告、受理对象、采购合同、发票、资金兑付和活动期限；外地项目不能套用。'],['I7','I9'],['算力券能不能用于识别新增研发？']],
 ['data','数据资产：入表、权利和税基',['数据资产','入表','会计','账面','评估','税基','轻资产','模型权重','软件著作权'],
 '会计入表、评估价值和所得税计税基础是三个口径。数据、代码、模型或许可的估值提高，不等于可以按评估金额税前摊销。',
 ['先核数据控制及可使用范围、来源和成本凭证；按现有会计准则判断入表条件，税务再核单独的计税基础与扣除历史。','并购时核训练权、再许可、控制权变更和个人信息转移，不能只用交易对价替代权利或税务证据。'],['T1','M3','M4','M5','M8'],['股权收购和资产收购有什么税务区别？']],
 ['deal','软件并购：股权、资产与业务包',['并购','股权收购','资产收购','股权转让','目标公司的股权','计税基础会上调','重组','顾问费','交割','尽调','免税重组'],
 '股权购买通常不改变目标公司资产税基；单项资产转让与符合条件的整体业务包不是同一增值税规则。增值税和所得税要分别判断。',
 ['2026年第25号公告规定，有偿转让股权（不含有价证券）属于相关进项不得抵扣的非应税交易；核查尽调等费用实际用途。','业务包测试看独立运营业务、资产和相关债权债务与员工、商业目的和纳税人条件；企业所得税特殊性处理还要另核支付及持续经营等条件，可能递延而非永久免税。'],['M1','M2','V5','V8'],['软件著作权转让有专项税收优惠吗？']],
 ['tech','技术转让与普通软件销售',['技术转让','技术开发','技术许可','五百万元','500万元','软件著作权转让'],
 '符合条件的技术转让所得与常规软件订阅收入不可混为一谈；增值税免税和企业所得税优惠分别判断。',
 ['合格居民企业的技术转让所得，年度不超过500万元的部分免征企业所得税，超过的部分减半征收；门槛是合格所得，不是合同总金额。','核验技术权属、交易形式、证明备案及所得的单独归集；免税交易也要核进项限制。'],['V4','T14'],['数据入表后能按评估额摊销吗？']],
 ['macro','就业、消费与宏观税基',['宏观','个税','个人所得税','消费','就业','工资税基','社保','税收归宿','财政收入'],
 '一家公司应纳增值税下降，不代表宏观税收下降。分别看最终应税消费、工资个税税基和国内利润税基。',
 ['AI若替代部分岗位，个税税基可能收缩；若改善生产率且劳动者再就业，方向未定。加价率、国内外利润归属和优惠影响企业所得税；终端价格、销量与消费结构影响增值税。','不能把雇主代缴个税、供方缴VAT和企业自担税额合在一起。社保与预算税收单独列示。'],['T1','T2','D3','E6','E7','E8'],['AI 降价以后，终端消费税基一定变小吗？']],
 ['method','实证选题、查新和识别策略',['选题','研究设计','开题','查新','论文','双重差分','did','识别','因果','事件研究','实证','文献','数据怎么'],
 '把大题缩为“制度变化×交易对象×机制×可观测结果”。先做能用发票和申报对账的机制分解，再谈因果。',
 ['推荐例：《SaaS企业外购算力与增值税实缴的环节转移》。最小数据包括销售、工资、算力发票、抵扣、留抵/退款以及上线批次。','采用与补贴申领可能内生。有可信批次和可比对照才考虑事件研究/DID；做平行趋势、同期政策、口径和弱识别检查。拿不到授权数据就保留模拟或探索稿。','公开来源可用于初步查新；CNKI/WoS 的正式查新与逐条数据授权不会由本问答接口代办。'],['D4','E1','E2','E3','E4'],['企业和产业链的增值税怎么分别测算？']]
];
entries.push(
 ['compute-rental','机架与服务器租赁：一般纳税人按有形动产经营租赁判断',['机架','服务器租赁','服务器出租','设备租赁','有形动产经营租赁','租gpu','租服务器'],
 '根据税务总局2026年8月27日的问答，一般纳税人提供机架或服务器等设备租赁，按有形动产经营租赁适用13%。',
 ['判断依据是是否在约定期间将设备交给客户使用且所有权不变；客户仅购买按量计算结果或调用 API，不因合同出现“算力”就套用13%。这里也不对所有 API 统一定税率。','租赁、托管、运维、算力访问等如在一个合同内，核各项目是否独立交易以及交易实质。计算客户可抵进项仍要核真实交易、凭证及用途。'],['V1','V3','V14'],['外购算力替代用工的测算，税率怎么设？']],
 ['merger-rules','企业合并和分立：2026年所得税征管新规',['企业合并','合并分立','合并或分立','企业分立','关键股东','前十大','股东锁定期','国家税务总局公告2026年第13号'],
 '对于重组日在2026年1月1日以后的企业合并、分立，可按国家税务总局公告2026年第13号分别核对适用一般性和特殊性处理的对应部分。',
 ['应核达成一致的居民企业股东合计持股是否超过50%；同时核对持股不低于5%的居民企业股东及前十大居民企业股东的一致意见和12个月内转股限制，不能只看一个比例。','本文件是所得税征管公告，不是财政部、税务总局同为2026年第13号的增值税公告。单独出售软件著作权、数据或股权收购不应直接套用合并分立规则。'],['M7','M1','M2','V5'],['软件并购的业务包如何判断增值税？']],
 ['embedded','嵌入式与工业软件：拆分交付，再分别核优惠',['嵌入式','工业软件','工业交付','设备一起','软硬件','现场部署','系统集成','验收和维护'],
 '先看软件是否与设备一起交付、是否单独计价、安装和维护是否独立交易。产品增值税即征即退和软件企业所得税减免，要分别核资格。',
 ['合同、版本交付、验收、软硬件成本与发票须可对应。财税〔2011〕100号对随硬件一并销售的嵌入式软件销售额有专门计算口径；不要简单将设备和软件的合同总价代入3%的比较。','在2021年第10号公告适用条件中，嵌入式软件产品开发销售和自主开发销售的两个收入占比分别不低于45%和40%；这只是所得税资格条件的一部分，不是所有工业软件都达到或适用。','不能因企业被归为工业软件就决定发票税目。单独出售软件、委托开发、集成服务、随设备交付是不同的待核事实。'],['V3','V5','V13','T3','T4'],['独立收取的运维费也能算软件产品退税吗？']],
 ['modelusage','按量 AI API 的训练与商用推理归集',['按Token','按量计费','商用推理','模型api','模型调用','推理服务','训练和商用','研发归集'],
 '同一模型 API 的调用成本也可能分别用于研发和销售交付。先按发生用途归集，再核能否进研发辅助账和增值税抵扣，不把 Token 数量本身当作资格。',
 ['研发阶段留存项目立项、研发日志、相关试验和技术目标；日常生产推理、常规维护、售后服务应按实际性质分开。','按独立项目标签、环境、使用量、合同和发票逐笔归集。纯外购算力不自动构成委托研发，无法区分的支出不能随意全归研发。','模型访问服务与单独的技术授权须按合同定性；跨境进口和向境外客户出口是两条不同的核对路径。'],['T6','T7','T8','V2','V5'],['如果只是购买境外 API，哪些材料用于核对进项？']]
);
entries.push(
 ['market-change','软件行业市场重估与AI采购预算',['软件股','igv','估值','软件行业市场','ai预算','企业预算','软件收费','席位订阅','按成果收费','收费模式','护城河'],
  '资本市场重估与企业采购预算变化可以同时发生；收入模式正从席位订阅拓展至用量及部分成果收费。',
  ['高盛12月报告：IGV截至12月14日年内约跌5%；春季约22倍的远期市盈率在12月11日回升至约25倍。','West Monroe调查中，AI占 IT 预算超过10%的受访买方比例由2025年23%升至2026年74%；两年不是同一企业面板。','分析收入需核付费客户数、单价、用量、模型推理成本及交付责任，不能把估值变化当实际税基变化。'],['R12','R13','D9'],['AI编程是否一定提高研发效率？','订阅和模型按量服务怎样识别税目？']],
 ['productivity','AI研发效率的实证证据',['研发效率','ai编程','程序员效率','随机实验','metr','4867','生产率','任务完成','代码生成'],
  'AI辅助开发的实际效应因任务、样本和指标不同而异，不能直接推出统一减员比率。',
  ['Cui等三项现场实验覆盖4867名开发者，完成任务量相对对照组增加约26%。','METR早期2025年研究中，16名开发者完成246项熟悉代码库任务，允许AI后平均耗时增加19%。','2026年METR更新说明，新一轮实验受选择偏差和并行任务计时影响，不能可靠量化当期提效程度。','研究时应区分替代、互补及因需求扩张造成的规模效应，并观察任务量、质量、工时、算力和采购。'],['R14','R15','R16','D9'],['如何将AI采用与税负变化做成实证研究？']],
 ['compute-industry','智能算力扩张与公司成本结构',['智能算力','直真科技','算力供给','eflops','机房','算力行业','算力折旧','成本结构'],
  '智能算力是基础设施，供给增长不等于所有软件企业实际采购增长。',
  ['工信部披露2026年6月底智能算力2185 EFLOPS（FP16），同比增长177%，东部占55.9%。','直真科技2025年报披露算力服务折旧与摊销约7351.63万元，占公司总营业成本40.37%。','计算时分开自建设备、外购计算服务与模型调用，资本开支不是外购算力的直接代理变量，也不能将业务组合变动直接归为AI的因果作用。'],['D10','D12','D1','D2'],['自建算力和外购算力有什么税务区别？']],
 ['fiscal-data','全国税收背景与区域财政边界',['2026年财政收支','全国税收收入','税收收入数据','税收增长','区域税收','区域财政','税源转移'],
  '2026年1—11月全国税收收入174121亿元，同比增长5.6%。全国收支数据是宏观背景而非AI贡献。',
  ['增值税、企业所得税和个人所得税分别考察最终应税销售、企业利润与劳动者所得。','算力部署地、软件经营地及服务使用地可能不同，税收归属还取决于真实交易、企业组织和适用规则。','不同统计期和分母的区域指标不能直接相减当作税源转移规模。'],['D11','D10','D2','V1','T1','T2'],['价格下降10%后需求至少增长多少才能维持销售税基？']],
 ['eligibility','软件企业人员比例及研发资格',['人员比例','研发人员比例','25%研发','本科比例','人员减员','研发人员占比','软件企业认定'],
  '人员数量变化会改变比例分母，不能仅凭减员断定软件企业失去或者获得优惠资格。',
  ['2021年第10号公告条件包括汇算清缴年度月平均本科及以上人员比例不低于40%、研发人员不低于25%；研发费用占比不低于7%、境内研发费用占比不低于60%。还须满足其余法定条件。','示例：100人中研发25人，减20名非研发后研发占比31.25%；若研发同时降至15人、总人数80，则占比18.75%。','应核完整收入、知识产权、人员和其他资格及实际享受年度；此处不自动判定符合优惠。'],['T3','T4','T5','T16'],['亏损期研发优惠怎样兑现？']]
);

// Expanded knowledge cards. Each lead is a short independently written synthesis, not verbatim source text.
entries.push(
 ['salary-data','软件与信息技术业工资水平',['平均工资','软件行业工资','软件业工资','薪酬水平','程序员工资','软件行业薪资','人工成本数据'],
 '2025年信息传输、软件和信息技术服务业，城镇非私营单位年平均工资248752元（名义增4.1%），私营单位128166元（增4.0%）。',
 ['规上企业同一行业门类的平均工资为242019元，专业技术人员275504元。三个统计口径不能直接混在一起。','这不是全部程序员薪酬，也不是软件业企业人均总用工成本；后者还可含单位社保、福利与其他成本。'],['WAGE25','Y21'],['软件业就业和工资变化如何影响个税？']],
 ['job-data','就业和劳动投入的研究口径',['就业人数','从业人数','从业人员规模','软件行业就业','软件业就业','员工总数'],
 '工信部2021年快报显示软件业年平均从业809万人，同比7.4%，工资总额增15%。这是历史口径，不是2026年就业人数。',
 ['不能用2021年样本推演当前减员人数；企业年报员工总数还包括非软件业务。','以期初期末、平均人数、人员结构、工时、薪酬和裁撤原因配对，并追踪需求变化；量化工资个税不能只乘一个平均税率。'],['Y21','WAGE25','T2'],['软件与信息技术业平均工资是多少？']],
 ['rd-data','全国研发投入和企业创新主体',['全国研发','研发经费','科研经费','研发强度数据','科技经费','研发投入统计','财政科技支出'],
 '2025年我国研发经费39288.2亿元，同比增长8.2%；占国内生产总值2.80%。企业研发经费30394.4亿元，占全社会77.4%。',
 ['国家财政科技支出13184.5亿元，同比增长4.4%。这是全国统计，不能作为软件行业或单个公司的研发费用。','研究企业政策兑现应追踪合格研发费用、会计口径、税务加计与实际现金税差异。'],['D6','RDEX'],['研发投入怎样衡量财政政策效果？']],
 ['digital-scope','数字产业、数字经济和软件行业的区别',['数字经济','数字产业','数字产业规模','行业口径','统计范围','软件行业定义','软件行业分类'],
 '软件和信息技术服务是数字产业中的组成部分，数字产业还包括电子信息制造、通信及互联网相关服务；数字经济概念更宽。',
 ['工信部月度行业统计与国家统计局行业门类增加值、企业财报总收入各有范围。','2026年1—10月软件业务收入13.2352万亿元，前三季度数字产业收入32.41万亿元：不能直接相减求其他产业收入。'],['DIG26','NBS25','STATDEF','D2'],['软件行业产值和增加值有什么区别？']],
 ['stats-method','行业统计可比口径和数据修订',['可比口径','统计口径','统计样本','数据修订','快报','年报统计','同比计算','月报年报'],
 '使用发布机构官方同比而非简单拿两年快报金额相除。不同期调查对象、规模门槛、企业新增退出或历史修订会影响对应基数。',
 ['月度累计数不是单月；全年快报、年度统计年报、国家统计局核算更新应分别存储。','做企业面板时记录企业代码、来源期、发布时间、数据版本、单位，不能用行业总量代替企业级数据。'],['STATDEF','Y21','Y22','Y23','D1','D2'],['软件业历年收入变化如何？']],
 ['ai-cost','智能体任务成本与Token经济学',['token成本','token经济','每次调用成本','推理成本','每任务成本','模型成本','重试成本','缓存成本','智能体成本'],
 '成本评价应从单次模型访问扩展到完成一个业务任务的全链路成本：输入输出Token、工具调用、缓存、失败重试、人工复核及容量承诺。',
 ['不同模型的输入、输出及缓存费率可能不同；按实际计费记录核算，而不是统一使用每千Token价。','以任务成功率、质量、响应时间和单任务净贡献为约束，避免只比较模型标价。'],['DEL_COST','R13','D12'],['按成果收费如何核算利润？']],
 ['ai-pricing','智能体时代软件商业模式',['商业模式','定价模式','按席位','席位收费','用量收费','按用量','成果收费','结果收费','按任务收费','agent pricing'],
 '席位订阅按账户计价，用量模式按调用或消耗计价，成果模式根据约定的有效交付计价；企业可以保留混合模式。',
 ['按量收费收入会随实际使用波动，同时推理、工具及运维成本也可能波动。按成果模式需定义成功条件、失败重试、验收和责任。','德勤2026预测与West Monroe调查描述商业模式变化，不能作为已经全面替代席位收费的事实。'],['DEL26','R13','PAC14'],['软件企业按成果收费如何确认收入？']],
 ['ai-sourcing','企业如何获得AI智能体',['智能体采购','自建智能体','企业智能体','内部自建','现有平台','云平台自建','ai native','AI原生'],
 '德勤面向美国大型机构的调查中，内部自行开发、从既有软件平台取得、利用大型云平台自建分别被67%、57%、56%的机构选择。',
 ['这些方式可以同时采用，比例非市场份额；样本不是中国软件业。','决策需比较自有数据和流程集成、成本、交付时间、治理、供应商依赖和退出迁移。'],['DEL27','DEL_COST','E10'],['传统软件护城河是否会消失？']],
 ['arr','ARR、MRR与软件订阅收入',['arr','mrr','经常性收入','年化订阅收入','月度经常性收入','年化收入'],
 'ARR和MRR是年化/月度经常性收入的经营分析指标；定义依企业披露而异，不直接等于财务报表确认收入。',
 ['记录期末有效订阅、扩容、缩容、新增、流失、合同期限，区分承诺用量和实际消费。','会计按履约义务确认收入；经营指标、订单金额、预收款、现金流与应税销售额须单独验证。'],['PAC14','D5','R13'],['订阅续费率与净收入留存率有什么区别？']],
 ['retention','订阅续费率、流失与净收入留存',['续费率','流失率','nrr','grr','净收入留存','客户留存'],
 '续费率可按客户数或金额衡量；净收入留存率通常比较期初既有客户群期末经常性收入（含扩缩容、不含新增客户）与期初。',
 ['须确认销售年度、月度或合同续期窗口，以及客户是否按法人或账户计算。','若客户量稳定但按席位下降、用量上升，需分解净收入变化，不可把全部收入增长归因于AI。'],['D5','R13','DEL26'],['软件订阅客户如何衡量经营质量？']],
 ['unit-economics','软件业务的单位经济模型',['单位经济','单任务毛利','单用户毛利','边际成本','毛利率','推理毛利','贡献利润'],
 '单位收入减相应变动成本得到单位贡献，毛利率通常为收入减营业成本后除以收入；两者不能混用。',
 ['传统订阅已含开发、托管、交付等成本；AI产品每次请求可能增加计算、工具、数据和人工验收成本。','单任务成本应用成功交付任务作为分母，并单列固定成本和研发投入。'],['DEL_COST','D12','PAC14'],['AI算力折旧与租赁成本如何比较？']],
 ['capital-v-buy','自建算力与外购算力的经济比较',['自建外购','外购和自建','自建还是租','租算力还是买','算力资本开支','算力设备折旧','总拥有成本'],
 '自建通常包含设备购置、机房、能耗、运维和利用率风险；外购按合同支出可能具有弹性，却可能有最低承诺、涨价和迁移成本。',
 ['用等质量、等任务、同周期现金流和设备有效利用率比较；会计折旧并非当期购置现金流。','分别核实进项抵扣、所得税扣除、研发用途和合同权利，不能把设备资本支出与云服务采购混成一列。'],['D12','DEL_COST','V9','T1'],['服务器租赁增值税税率怎么判断？']],
 ['digital-invest','智能算力和数字基础设施最新数据',['智能算力规模','全国算力','智能算力增长','算力规模','2592','数据中心基础设施','5g基站'],
 '工信部2026年11月24日披露：截至9月底我国智能算力2592 EFLOPS，同比增长146%；5G基站525.4万座。',
 ['设备供给容量并非实际GPU小时使用量或行业收入，东部部署地也不直接等于税款缴纳地点。','研究时按供方、采购方、服务交付地和真实使用量匹配；注意芯片精度和统计期口径。'],['DIG26','D10','D12'],['数字产业2026年收入规模如何？']],
 ['customer-service','AI客服与劳动生产率',['ai客服','客服生产率','客服效率','客户支持','generative ai at work'],
 '客服场景现场研究表明生成式AI有可能提高任务处理效率，效应在经验水平不同的群体之间存在差异。',
 ['指标需区分每小时完成工单、一次解决率、服务质量、用户满意度和人工复核。','客服实验结果不能外推至所有软件开发、营销和财税岗位，也不能直接作为裁员人数。'],['E4','E5'],['AI编程效率的实证证据有哪些？']],
 ['kingsoft','金山办公：订阅、数字办公与AI转型研究',['金山办公','wps','办公软件案例','办公软件公司'],
 '金山办公2025年报可用于研究订阅收入、办公服务、研发和AI协作，但总收入增长并不直接等同于AI增量收入。',
 ['抓取报告期与上年同期业务分部、订阅用户、研发费用/资本化、经营现金流和所得税附注；同公司不同口径不得直接比较。','无单列AI收入时注明缺失，不能凭付费用户增长反推出AI收入。'],['D5','PAC14'],['用友网络财报如何分析？']],
 ['yonyou','用友网络：转型期间盈利和现金流',['用友','用友网络','yonbip','企业管理软件案例','erp企业'],
 '用友2026年三季度报告：前三季度归母净亏损约12.47亿元（上年同期约13.98亿元），经营现金流净额约-9.23亿元。',
 ['亏损收窄不等同于经营现金流转正。分析需区分收入、费用、减员、资本化、应收、合同负债及业务转型。','仅能描述披露事实，不把亏损变化认定由AI采用造成。'],['YON26','PAC14'],['金山办公与用友网络如何对比？']],
 ['zws','中望软件：工业设计与工程验证',['中望软件','中望龙腾','cad软件','cae软件','工业设计软件案例'],
 '中望2025年报提供工业设计软件相关经营、研发及非经常性损益披露，适合研究工业软件验证、销售与研发投入。',
 ['区分许可证、订阅、服务及海外收入，核行业及产品投入和开发阶段。','软件退税与所得税优惠分开观察，不能把政府补助、退税和研发加计直接相加作为同一利润来源。'],['D7','V13','T6'],['工业软件与嵌入式增值税如何判定？']],
 ['taxfriend','税友软件：财税数字化和企业服务',['税友','税友股份','税友软件','财税软件案例'],
 '税友集团2026年半年报可用于观察财税数字化业务、企业服务与经营结构；先依披露区分政府端、企业端服务及会计口径。',
 ['分析产品订阅、服务、数据合规成本、研发支出和现金纳税；无法取得合同与申报明细时仅作财报层面描述。','不能把平台收入、应税收入、发票金额及个税代扣视为同项数据。'],['D8','PAC14','P810'],['财税平台的涉税信息报送如何处理？']],
 ['recognition','软件订阅收入与履约义务',['收入确认','会计收入','履约义务','合同负债','订阅怎么确认','预收订阅收入'],
 '会计按收入准则识别合同和履约义务；持续向客户提供访问服务的收入通常随履约确认，不是收到全年预付款就确认为全年收入。',
 ['例如年初预收12万元、服务12个月且履约均匀，简化会计示例每月确认1万元；合同实际义务不同则另判。','增值税纳税义务按税法判断，税务时点可能与会计分期不同。'],['PAC14','V1','V5'],['预收一年的SaaS款什么时候交增值税？']],
 ['outcome-rec','成果付费与可变对价',['可变对价','成果付费确认','按成果收费会计','验收收费','结果收费收入'],
 '先判断企业承诺持续可用的服务还是交付明确成果，再评估可变对价及其限制、履约进度和验收。',
 ['需界定处理成功、重复提交、退款、服务信用额和责任条款。不能仅按Token计量推定应确认收入。','如有另行购买模型或转售服务，还要判断主要责任人/代理人；税务按真实交易另核。'],['PAC14','DEL26','V1'],['平台服务总额法和净额法如何区分？']],
 ['gross-net','平台总额法与净额法',['总额法','净额法','主要责任人','代理人','平台佣金会计','平台流水'],
 '收入准则区分在向客户转让前控制商品或服务的主要责任人，与安排其他方提供的代理人；前者通常按总额，后者通常按佣金净额。',
 ['根据交付责任、存货风险、定价等事实核控制权，不以付款经过谁账户或是否开票作为唯一依据。','平台涉税报送收入总额口径不同于自身会计收入，两者必须对账。'],['PAC14','P15','P810'],['平台涉税信息收入总额等于应税收入吗？']],
 ['new-vat-form','2027年起新版增值税及附加税费申报表',['2026年第24号','增值税申报表','新版申报表','新申报表','24号公告','智能预填','增值税附加税费申报'],
 '国家税务总局公告2026年第24号于12月1日成文，2027年1月1日起施行；2026年12月24日尚未生效。',
 ['适用以税款所属期判断，非简单以填报日判断。新增或调整业务信息表、主表及销售、进项、附加税费等附列资料；首次使用按规定结转上期余额。','企业应准备销项、未开票销售、进项、减免、简易计税等明细；预填数据仍需人工核验。'],['P24'],['税务行政复议规则什么时候生效？']],
 ['new-reconsider','税务行政复议规则的生效时间',['63号令','第63号','税务行政复议规则','新复议规则','2027年复议','行政复议新规'],
 '新修订的《税务行政复议规则》为税务总局令第63号，2027年1月1日起施行。不能提前当作2026年的有效规则。',
 ['新版补充发票、信用等事项，优化普通与简易程序。具体申请、期限和救济路径以相应时点有效上位法及规则为准。','第63号令不能擅自修改现行税收征管法第88条；修法草案不等于现行法律。'],['P63','P63EX','PCL'],['纳税争议是否需要先缴税？']],
 ['tax-dispute','纳税争议与税务行政争议',['清税前置','复议前置','纳税争议','先缴税','税务争议','行政诉讼','税务处罚'],
 '按现行税收征管法第88条，纳税争议通常须先缴清税款及滞纳金或提供相应担保，再申请行政复议；对复议决定不服再起诉。',
 ['罚款、强制执行及税收保全等争议路径不同；还需核新行政复议法规定的其他复议前置类型。','未来规则或修法草案不自动改变当日适用路径；实务须逐项确认文书、期限和事实。'],['PCL','P63'],['税款追征期限是什么？']],
 ['tax-recovery','税款追征期限和滞纳金',['追征期限','税款追征','滞纳金','税务机关责任','计算错误','偷税追征'],
 '现行征管法第52条区分税务机关责任、纳税人计算错误及偷税抗税骗税，不是一律三年或五年。',
 ['税务机关责任一般三年补缴且不加收滞纳金；纳税人计算错误等失误一般三年，特殊情况五年并计滞纳金；偷税抗税骗税不受前述期限限制。','第32条通常按日万分之五加收滞纳金。处罚时效与税款追征期限不是同一概念。'],['PCL'],['税务争议是否要先缴税？']],
 ['e-invoice','数电发票开具与红冲',['数电发票','红冲','红字发票','发票额度','电子发票','数电票'],
 '国家税务总局2024年第11号公告明确数电发票法律效力，按用途确认和入账情况处理红冲。',
 ['已用途或入账确认时，通常由一方发起并经对方确认，再由开票方开红字发票；已申报抵扣的按确认单规定转出当期进项。','核交易真实、退款/终止、凭证、会计与增值税明细一致；不能因电子化降低合规要求。'],['PINV','V1','V5'],['企业所得税税前扣除凭证有哪些？']],
 ['deduction-evidence','企业所得税税前扣除凭证',['税前扣除凭证','无票费用','无票扣除','补开发票','换开发票','不合规发票','外部凭证'],
 '企业所得税扣除要求真实、合法、关联的凭证，且支出实际发生、与取得收入有关并合理。',
 ['境内增值税应税事项通常看对方身份及发票；境外采购和非应税事项按规定使用对应凭证。','合同、付款、验收和使用日志需保存；按28号公告核补开换开、无法补开及追补情形，不是所有无票费用都永远不得扣除。'],['PDED','T1'],['境外API的税前扣除与抵扣有什么区别？']],
 ['platform-tax','互联网平台涉税信息报送',['互联网平台涉税','平台涉税信息','平台报送','涉税信息报送','平台报税','收入报送'],
 '国务院令810号及税务总局2025年第15号公告规范平台信息报送。它是征管制度，不新增税种，不直接等同申报应纳税额。',
 ['报送口径涉及主体、店铺、交易总额、退款及净额；平台总额包含增值税款且不扣相应佣金服务费。','对账时分别保留平台报送金额、会计收入、增值税销售额、所得税纳税调整；依法处理个人信息。'],['P810','P15','PAC14','P22'],['平台分拆收入有哪些风险？']],
 ['platform-risk','平台收入分拆及违规报送风险',['分拆收入','违规报送','平台处罚','瞒报','虚假店铺','虚假主体'],
 '互联网平台应确保报送真实准确完整；以不合理主体安排分拆同一纳税主体收入，可能触发征管、处罚和信用风险。',
 ['2025年第22号公告明确限期改正与严重违法情形；不得伪造或篡改涉税信息。','合规核查应对应实际经营主体、真实合同订单、款项、退款、佣金与发票。'],['P810','P15','P22'],['平台涉税信息报送收入怎样对账？']],
 ['sme-program','2026年“智赋万企”及中小企业AI应用',['智赋万企','四千工程','中小企业人工智能','中小企业ai','中小企业应用读本','工业智能体政策'],
 '工信部2026年12月公布“智赋万企”全国行及2026年中小企业AI应用参考读本，推动需求诊断、供需适配和场景推广。',
 ['到2028年底目标服务不少于2万家中小企业、开发不少于1000个工业智能体、推广不少于1000个应用场景。','这些是产业行动目标，不等于已经达到、已拨付补贴或所有企业均可申请；具体地方执行通知需另查。'],['P531','P383','I3'],['地方算力券怎样评价政策效果？']],
 ['ai-compliance','生成式人工智能服务合规范围',['生成式人工智能服务','人工智能合规','大模型合规','ai合规','内部部署合规'],
 '生成式AI暂行办法针对向中国境内公众提供生成内容服务的情形；仅内部研发应用未向公众提供服务，不适用该办法，但仍受其他法律规范。',
 ['梳理数据训练、用户输入、内容输出、个人信息、服务协议、投诉和安全责任。','不能因为使用开源模型或境外API就当然免除适用义务，具体业务依法核定。'],['PAI','M4','M6'],['人工智能生成合成内容标识有什么要求？']],
 ['ai-label','生成合成内容标识',['ai标识','生成合成内容','隐式标识','显式标识','ai生成标识'],
 '人工智能生成合成内容标识办法自2025年9月1日起施行；适用服务和传播环节须按规定提供、核验或声明标识。',
 ['显式标识面向读者，隐式标识与文件元数据等有关；应当依据具体服务内容及标准执行。','不得恶意删除、篡改、伪造标识；不等于所有内部文本都必然承担同样义务。'],['PLABEL','PAI'],['向境内公众提供生成式AI服务有哪些合规风险？']],
 ['innovation-elig','研发费用会计、高新认定、加计扣除三种口径',['三种口径','研发费用口径','研发费用归集口径','高新研发费用','研发税会差异'],
 '会计、企业高新技术认定、企业所得税研发加计扣除的目的、范围、时间及证明不同，不能直接互认。',
 ['按项目建立辅助账，区分技术研发、例行维护、商业推理及客户交付；形成无形资产与费用化处理不同。','税收优惠另核资格、研发活动、范围及共同成本分摊，年报研发费用不是申报加计金额。'],['T4','T6','T7','T8'],['外购模型API训练与商用如何分摊？']],
 ['subsidy-tax','财政补贴的所得税处理',['政府补助所得税','财政补贴税','不征税收入','专项用途财政性资金','财政性资金'],
 '财政性资金一般不能凭“政府补贴”名称自动认定为不征税收入。财税〔2011〕70号对符合规定的专项用途财政资金有条件。',
 ['核资金拨付文件、专项管理要求及单独核算；如按不征税收入处理，对应费用及资产折旧摊销的扣除另按税法。','比较算力券的名义补贴与实际现金兑付，避免只比较申报总额度。'],['T10','T1','I7'],['算力券与研发税收优惠如何评价？']],
 ['loss','研发企业亏损与税收抵扣兑现',['亏损结转','亏损弥补','五年亏损','十年亏损','亏损企业研发','没有利润','加计扣除亏损'],
 '优惠扣除减少应纳税所得额，不是直接现金退款；亏损企业的当期所得税节省一般受到应税所得约束。',
 ['符合高新技术企业或科技型中小企业等条件的特定亏损可依财税〔2018〕76号核延长弥补期限。','研究应区分会计递延所得税资产、税务可结转亏损、后期实际抵税和现金流；不能默认亏损一定得到利用。'],['T1','T6','T9'],['财政补贴和税收优惠哪个适合初创期？']],
 ['equity-incentive','软件企业股权激励与技术入股',['股权激励','技术入股','限制性股票','期权税','技术成果投资入股'],
 '技术人员现金工资、股权激励、技术成果投资入股有不同税务处理和风险；财税〔2016〕101号对符合条件的情形规定递延等政策。',
 ['核人员身份、标的、公司类型、持有及转让条件、备案与税基，不因企业属于科技行业就自动优惠。','不能把递延理解为永久不纳税。'],['T11','T2','T1'],['股权收购资产收购税基有何不同？']],
 ['venture','创业投资与初创科技企业',['创业投资','天使投资','创投抵扣','初创科技型企业','风险投资税收'],
 '符合规定的创投企业、天使投资个人对合格初创科技型企业投资，可按适用规则核相应投资额抵扣优惠。',
 ['应合并核投资方式、持有期限、企业认定、年度、投资人类型和限额；不要拿所有软件初创自动套用。','财政基金股权出资与税收抵扣的兑现时点、风险和退出不同。'],['T12','T13','I8'],['政府投资基金如何评估新增创新？']],
 ['tp','跨境关联交易与模型知识产权',['转让定价','关联交易','独立交易原则','无形资产贡献','成本分摊协议','跨境模型'],
 '跨境软件许可、模型研发、云服务与数据交易应核实功能、风险、资产、实际价值贡献及独立交易定价。',
 ['合同名义所有权不能单独决定利润归属；核研发、改进、维护、保护和利用贡献。','企业所得税关联分析、增值税跨境规则及数据跨境安全分别判断。'],['T15','M6','V10','V11'],['模型API跨境采购进项如何核对？']],
 ['privacy-deal','数据跨境与个人信息并购',['数据跨境','个人信息跨境','并购个人信息','数据出境','训练数据授权'],
 '合并或转让数据时不能只转移数据库访问权限；要核权属、授权用途、个人信息处理义务及跨境适用要求。',
 ['根据个人信息保护法、促进和规范数据跨境流动规定逐项核数据类别、主体及例外；政策门槛随时间可能变化。','企业资产评估、会计入表与所得税计税基础分别论证。'],['M4','M6','M3'],['数据入表是否意味着税基调整？']],
 ['regional-chain','软件与算力产业链区域税源',['税源归属','税收属地','区域税源转移','税收区域分布','跨省税源','算力地区税'],
 '算力机房、采购企业、注册地址和最终服务使用地可能不同。产业收入分布、算力分布与各地税收归属不能直接等同。',
 ['分别核交易纳税主体、经营组织、服务发生与实际申报，跨地区企业所得税及增值税分配规则需按事实另核。','用匹配企业、合同、发票、地区申报与终端需求估计区域异质性，而不是以东部算力占比作为税源占比。'],['D2','D10','D11','V1','T1'],['全国软件业分地区收入变化如何？']],
 ['demand-elasticity','降价后的数量增长与应税销售',['需求弹性','降价10%','价格下降','维持销售额','销量增长','需求阈值'],
 '价格下降比例为d时，若希望销售额不变，数量至少增长d/(1-d)。如降价10%，需要数量增加约11.11%。',
 ['这只是同质商品、同税率、不含税价条件下的机械分解；还要比较退款、质量变化、客户类型和真实边际成本。','不据此推断消费端总体税收变化，完整链条和所得税须单列。'],['V1','E8','R13'],['外购算力如何影响宏观税基？']],
 ['policy-eval','财政工具政策评价：增量与挤出',['政策评价','政策效果','政策绩效','补贴挤出','新增研发','财政工具评价','税式支出'],
 '政策成效应比较政策导致的新增研发或有效采用，而非把全部受助项目视为增量。区分名义额度、实际兑付及受益者。',
 ['跟踪未获支持、政策前后接近资格边界的企业和项目；需要可信识别假设才能称为因果。','量化现金税支出与财政补贴、政策附加性和退出后效果，并评估合规成本。'],['E1','E3','E11','I5','I6'],['地方算力券可做双重差分吗？']],
 ['research-data','软件产业实证数据与变量',['面板数据','数据来源','数据指标','变量设计','实证数据','数据台账','数据库'],
 '建立公司—时期—业务线数据：收入、营业成本、研发、工资、算力、资本开支、VAT净缴退、所得税、雇员人数、政策资格与事件。',
 ['对齐工信部行业统计、统计局国民经济核算、年报、财政税务原文和授权的项目级资料。','将未披露的变量标为缺失；区分财报现金流、费用、资本化与真实税款，避免插值制造观测。'],['D1','D2','NBS26','D4','D5','D6'],['如何确定AI采用的处理组和对照组？']],
 ['event-ident','AI采用事件与因果识别',['平行趋势','处理组','对照组','事件研究','内生性','双重差分','事件识别'],
 'AI采用时点需要可观测、明确且可核实；企业自主上线通常具有内生性，单纯前后对比只能描述相关性。',
 ['先核政策/技术推出时序、处理前趋势、样本的可比性、其他同时冲击、异质处理效应和反向因果。','如没有有效外生变化，使用描述性或机械分解、情景模型比勉强报告因果更可信。'],['E1','E2','E4','E5','R14','R15'],['软件研发效率随机实验有哪些不同结果？']],
 ['policy-updates','近期政策更新索引（截至2026-12-24）',['政策更新','最新政策','最新法规','近期政策','12月政策','2027税务新规','政策时间线'],
 '近期重点：国家税务总局2026年第24号新版增值税申报表、第63号税务行政复议规则（均2027年1月1日实施）；工信部公布中小企业AI应用读本及“智赋万企”活动。',
 ['新文件的出台日、发文机关、适用地区和生效日须分开。政策目标不是企业已获得优惠，未来生效政策不是当前现行规则。','本库截至12月24日补录上述原文，未对法规库全部文件逐一重核；可打开税务总局动态索引继续核查。'],['P24','P63','P531','P383','P24LIST'],['新版增值税申报表什么时候适用？','第63号复议规则什么时候生效？']]
);
entries.push(
 ['small-company','小型微利软件企业所得税优惠',['小型微利企业','小微企业所得税','小型微利认定','5%所得税','小微企业六税两费'],
 '财政部税务总局2023年第12号公告规定，符合小型微利企业条件时减按25%计算应纳税所得额、按20%税率缴纳，政策延续至2027年12月31日（相当于合格所得按5%计算）。',
 ['企业应同时符合非限制禁止行业、全年应纳税所得额不超过300万元、从业人数不超过300人、资产总额不超过5000万元等条件。','小微企业所得税和增值税小规模纳税人是不同身份，软件企业优惠也应独立核资格。'],['PSMALL','T1','T3'],['小规模纳税人的增值税有何优惠？']],
 ['small-vat','软件服务小规模纳税人增值税',['小规模纳税人','增值税起征点','小规模增值税','1%征收率','月销售额10万'],
 '2026年第10号公告规定，2026—2027年符合规定的3%征收率应税交易减按1%征收，销售、出租不动产或转让土地使用权等例外另核。',
 ['按月/季起征点、实际交易、纳税人身份、适用期限和开票选择判断；超过起征点按规定纳税，而非随意只缴超出部分。','一般纳税人、小规模纳税人、小型微利企业不可混淆。'],['V4','PVATN','V1'],['小型微利企业所得税优惠有哪些条件？']],
 ['rd-prepay','研发加计扣除的预缴与年度申报',['研发加计预缴','研发预缴','7月预缴','10月预缴','A107012','研发费用预缴'],
 '税务总局2023年第11号公告允许符合条件的企业在7月预缴申报期享受上半年研发费用加计扣除，或10月、年度汇缴按规定享受。',
 ['企业依据实际归集的研发费用自主判别、申报、资料留存备查，年度最终汇缴核算调整。','A107012研发加计优惠明细表与立项、费用归集等资料对应；注意最新版填报要求。'],['PRDPRE','T6','PEITFORM'],['研发费用三种口径怎样分辨？']],
 ['high-tech','高新技术企业认定及所得税优惠',['高新技术企业条件','高新技术企业认定','高企认证','高新认定','高企条件','高企优惠'],
 '高新技术企业认定与国家鼓励的软件企业认定是不同制度；符合企业所得税法有关条件的高新技术企业适用15%企业所得税税率。',
 ['认定涉及核心知识产权、高新技术领域、科技人员、研发投入、高新产品（服务）收入、创新能力和合规等。','按年度核证书有效、人员和研发明细以及申报、备查；不把研发加计与高企认定口径直接互认。'],['T1','PHI','PHITAX','T4'],['软件企业认定人员研发比例如何计算？']],
 ['eit-settle','软件企业所得税汇算清缴',['汇算清缴','企业所得税汇缴','企业所得税年度申报','A107042','A100000','所得税汇算'],
 '汇算清缴需核财务报表、总账明细、收入成本、扣除凭证、纳税调整、亏损弥补与税收优惠，计算税额并减除已预缴税款。',
 ['一般企业主表A100000、纳税调整A105000、研发加计A107012、软件集成电路优惠A107042及高新A107041等可按适用情况对照。','税务表样按所属期与当年官方版本核定；不将预缴、会计所得税费用和实际汇算应付混为一体。'],['T1','PEITFORM','PDED','PRDPRE'],['企业所得税税前扣除凭证有什么要求？']],
 ['discount-vat','折扣和软件服务增值税销售额',['折扣销售','促销折扣','折扣额','销售折让','价款折扣','折后销售额'],
 '财政部、税务总局2026年第25号公告规定，价款与折扣额在同一张发票金额栏分别注明时，按折后不含税金额计销售额。',
 ['如果没有按规定分别注明，不能据此直接扣减折扣金额。销售后折让、退款或服务终止还需看红字发票处理。','折扣属于销售价格变化，不应当随意将平台佣金或营销支出作为销项计税销售额扣减。'],['V8','PINV','V1'],['软件订阅价格下降如何影响终端税基？']]
);

// Explicit allowlisted researchers. Keep evidence lookup, modeling, and research design separate.
const skills=[
 {id:'business',name:'经营分析与会计',topics:['ai-cost','ai-pricing','ai-sourcing','arr','retention','unit-economics','capital-v-buy','recognition','outcome-rec','gross-net']},
 {id:'compliance',name:'税收征管与新规',topics:['new-vat-form','new-reconsider','tax-dispute','tax-recovery','e-invoice','deduction-evidence','platform-tax','platform-risk','ai-compliance','ai-label','policy-updates']},
 {id:'vat', name:'增值税与税负测算', topics:['vat-switch','input','product','credit','classification','advance','overseas','assets','embedded','compute-rental','small-vat','discount-vat']},
 {id:'innovation', name:'所得税与创新政策', topics:['rd','income','life','shanghai','modelusage','eligibility','innovation-elig','subsidy-tax','loss','equity-incentive','venture','sme-program','small-company','rd-prepay','high-tech','eit-settle']},
 {id:'transactions', name:'数据资产与并购', topics:['data','deal','tech','merger-rules','privacy-deal','tp']},
 {id:'research', name:'宏观与实证研究设计', topics:['macro','method','market-change','productivity','compute-industry','fiscal-data','stats-method','research-data','event-ident','demand-elasticity','policy-eval','regional-chain','rd-data','salary-data','job-data','digital-scope','digital-invest','customer-service','kingsoft','yonyou','zws','taxfriend']}
];
const skillOf=id=>skills.find(x=>x.topics.includes(id));
function splitQuestion(q){
 const comparable=q.replace(/(研发费用加计扣除|算力税负|所得税优惠|留抵退税|数据资产|股权收购)[与和](并购|研发费用|股权收购|资产收购|增值税|即征即退|数据资产)/g,'$1；$2');
 return comparable.split(/(?:[;；。]|[?？](?=.+)|[，,]\s*(?=另外|同时还|再问)|(?:另外|顺便问|分别回答)[:：]?)\s*/).map(s=>s.trim()).filter(s=>s.length>=2).slice(0,3);
}

const businessModels=[
 {id:'saas',tag:'订阅与日常经营',name:'SaaS 订阅与运维',short:'按年预收、续费、实施分开看',track:'saas',
   overview:'合同按账号、期限或调用量销售，常见分界是销售软件产品、持续访问软件及单独提供实施或运维。',
   questions:['SaaS 年费预收、按月确认收入，增值税什么时候缴？','订阅费、实施费和后续运维应怎样区分？'],
   checklist:['核实按账号还是用量计费、软件是否交付副本及客户取得的权利。','把合同付款日、实际开通日、首次开票日、项目验收和开票金额逐笔对账。','单列B2B和B2C合同、预收款和续费；不要用会计收入直接套税务时点。'],
   metrics:'未税订阅单价、续费率、预收未履约金额、开通到申报的时差。',
   caseTitle:'公开披露如何用',caseText:'金山办公2025年年报分别披露 WPS 365 和 WPS 软件业务收入，可用于示范拆分业务线，不足以推定两类合同的个案税率。',caseSource:'D5',refs:['V1','V3','V5','D5'],topics:['advance','classification','credit']},
 {id:'license',tag:'产品与授权',name:'软件许可证与即征即退',short:'一次性许可、安装培训、后续收费',track:'industrial',
   overview:'产品销售、软件使用许可、技术权利转让以及单独收费的运维不能从合同名称直接归到同一税目。',
   questions:['卖自主开发软件许可证并一起收安装培训费，怎么判断即征即退？','后续单独收费的维护服务和软件产品税率怎么区分？'],
   checklist:['核权利清单、软件产品实际交付、权属或登记证明及发票分类。','复核服务是否随产品销售，区分单独续保、远程运维、咨询与独立许可。','分列产品销售额、可分配进项、毛缴、即征即退、附加及回款；3%不是统一开票税率。'],
   metrics:'合格软件收入占比、实际缴纳额和退款、凭证分摊方法、回款周期。',
   caseTitle:'公开披露如何用',caseText:'中望软件2025年报列示软件产品增值税即征即退款。它是可引用的企业披露，不等于其所有收入都适用退税，也不代表全行业税负。',caseSource:'D7',refs:['V3','V4','V5','V12','V13','D7'],topics:['product','classification','tech']},
 {id:'industrial',tag:'工业软件与制造业',name:'工业软件和嵌入式交付',short:'设备、软件、部署及验收',track:'industrial',
   overview:'工业交付可能是一套设备附带嵌入式软件，也可能包含独立产品、定制开发、系统集成与维护。不要用供应商行业标签替代交易拆分。',
   questions:['嵌入式软件和设备一起交付，优惠资格和产品退税怎么分开核对？','工业软件定制开发、现场部署、验收和维护要留什么证据？'],
   checklist:['找价格清单、软件版本、软硬件成本明细、许可证、单独可交付性与现场验收记录。','核买方实际用途和是否可抵扣；核产品退税和软件企业所得税优惠的不同条件。','研究时区分单独销售、嵌入交付和实施服务，记录首单验证及复购，不用综合毛利倒推税负。'],
   metrics:'设备和软件报价、实施工时、验证周期、项目增值税毛缴及退款、合格收入占比。',
   caseTitle:'行业口径提醒',caseText:'工信部统计区分软件产品收入与信息技术服务收入，工业软件是软件产品的一个分项。统计分类是研究分组，不等同于发票税目。',caseSource:'D1',refs:['V3','V5','V13','T3','T4','D1','D7'],topics:['embedded','classification','product']},
 {id:'api',tag:'云服务与模型',name:'模型 API、算力与软件出海',short:'按量计费、训练与商用推理',track:'saas',
   overview:'把采购的训练算力、商用推理、模型许可和向客户转售的服务分开；境外采购与跨境销售的规则也要分开判断。',
   questions:['模型 API 按 Token 计费，训练和商用推理怎样归集研发费用？','买境外模型 API 和向境外客户卖 SaaS，税务需要分别核对什么？'],
   checklist:['区分API访问、独占资源租用、服务交付和授权权利；记录供应商所在地、实际接受方与合同定价。','用项目号、算力或Token日志、费用账、发票与付款凭证核对研发和生产推理。','分开测企业净缴、上游销项和全链税基；别把云支出或新增进项直接当作全链减税。'],
   metrics:'Token／GPU小时、单位有效推理成本、可抵进项、销售地、模型收入和人员工时。',
   caseTitle:'公开披露如何用',caseText:'税友股份2026年半年度报告披露财税垂域模型与智能体应用，可用于确认产品场景，但不能据此推断算力替代用工的幅度。',caseSource:'D8',refs:['V2','V5','V10','T6','T7','D8'],topics:['modelusage','overseas','rd','vat-switch']},
 {id:'deal',tag:'数据和交易尽调',name:'软件 IP、数据资产与并购',short:'代码、客户合同和数据许可',track:'lifecycle',
   overview:'买股份、买代码和著作权、承接可独立运营业务是不同交易。软件企业交易中，数据和模型权利可能比实物资产更重要。',
   questions:['买目标公司的股权，软件著作权的计税基础会上调吗？','收购代码、模型和客户数据时，什么能转让，什么要另行核验？'],
   checklist:['列出代码和著作权的权属、开源许可、第三方模型或数据授权、再许可限制与实际控制权。','分列会计估值、原计税基础、交易对价；核历史费用化、摊销和所得税优惠。','比对股权交易、单项资产、符合条件业务包的增值税与所得税；独立核查个人信息转移。'],
   metrics:'知识产权和许可清单、资产税基、交割税款、后续摊销现金税、客户合同可转让比例。',
   caseTitle:'会计与税务不可替换',caseText:'财政部数据资源会计规定提示先按准则判断确认与披露条件。即使形成入表金额，也不自动等于可在并购后摊销的税基。',caseSource:'M3',refs:['M1','M2','M3','M4','V5','V8','T14'],topics:['deal','data','tech']}
];

const guides={
 saas:{label:'SaaS 订阅与运维怎么问',tips:['收费：按年预收、按月还是按用量','交付：仅访问平台，还是另有实施和运维','时点：签约收款、开通、开票各是哪天'],
  example:'例如：我们一次收取 SaaS 年费，按月提供服务。收款、开通和开票不在同一天，增值税应在哪期申报？',
  template:'我们提供【订阅／实施／运维】服务，按【年／月／用量】收费。收款【日期】、开通【日期】、开票【日期】。想问：【纳税时点／哪部分应单独核对】。'},
 license:{label:'软件授权和退税怎么问',tips:['产品：自行开发、外购转售还是取得许可','交付：软件副本、授权范围和期限','收费：安装培训是否随售，后续维护是否另签'],
  example:'例如：我们销售自主开发的桌面软件，安装培训随同销售，次年维护另签。哪些收入要分开判断即征即退？',
  template:'我们销售【自主研发／代理】软件，交付【软件副本／使用许可】。安装培训【随售／独立签约】，维护【首年随售／另签】。想问：【税目／退税范围】。'},
 industrial:{label:'工业软件和嵌入式交付怎么问',tips:['交付：独立软件，还是嵌入设备一并交付','报价：设备、软件、部署及维护是否拆分','凭证：软件版本、现场验收、成本和发票'],
  example:'例如：工业控制软件随设备交付，另收现场实施费。嵌入式产品退税和软件企业所得税优惠要怎么分别核对？',
  template:'我们交付【独立工业软件／内嵌软件的设备】，设备和软件【是否分别计价】，部署或维护【是否另签】。想问：【增值税产品退税／软件企业所得税资格】。'},
 api:{label:'模型 API、算力和出海怎么问',tips:['身份：买方或卖方，境内还是境外','用途：训练、商用推理或软件服务出口','账单：Token／GPU 小时、价格、凭证和项目分摊'],
  example:'例如：购买境外模型 API 按 Token 收费，一部分用于研发训练，一部分用于客户推理。进项和研发费用要怎么分开？',
  template:'我们【采购／销售】模型 API，交易对方在【境内／境外】，按【Token／GPU小时／包月】结算。使用场景为【研发训练／商用推理／出口】。想问：【扣缴抵扣／研发归集】。'},
 deal:{label:'软件 IP、数据资产和并购怎么问',tips:['交易：买股权、单项资产还是整体业务','权利：代码、著作权、模型或数据授权','税基：账面价值、评估值、原计税基础分开'],
  example:'例如：我们计划收购目标企业股权，目标企业已有软件著作权和第三方数据授权。并购后哪些权利需确认，哪些税基不会自动变化？',
  template:'我们拟【收购股权／买单项资产／承接整体业务】；涉及【代码／著作权／数据授权】。目前知道的权利限制和计税基础为【可脱敏描述】。想核对：【税基／进项／授权条件】。'}
};
function getQuestionGuide(id){
 const model=businessModels.find(m=>m.id===id);
 return model?{...guides[id],examples:model.questions}:null;
}

const fieldLabels={sales:'原不含税销售额',wages:'原工资总额',other:'其他可抵扣进项',output:'销项税率',compute:'外购算力净价',rate:'算力税率',share:'本期可抵比例',salesDelta:'未税销售增减'};
const caseFields=Object.keys(fieldLabels);
const pctFields=new Set(['output','rate','share']);
const benchmark={sales:1000,wages:500,other:12,output:6,compute:200,rate:6,share:100,salesDelta:0};
const own=(x,k)=>Object.hasOwn(x,k);
const numeric='([+-]?[0-9][0-9,]*(?:\\.[0-9]+)?)';
const sep='(?:为|是|有|约|共|改为|改成|调到|调为|变为|增加到|减少到)?[：:=\\s]*';
const amount='\\s*(亿元|万元|元)';
const percent='\\s*%';
const rules={
 sales:['原不含税销售额|原未税销售额|原销售额|原不含税收入|不含税销售额|不含税收入',amount],
 wages:['原工资总额|原工资|工资总额',amount],
 other:['其他可抵扣进项|其他可抵进项|其他进项税额|其他进项',amount],
 output:['软件销项税率|销项税率|销售税率|销项',percent],
 compute:['外购算力净价|算力不含税价|算力净价|算力采购额|外购算力|算力价格',amount],
 rate:['外购算力税率|算力进项税率|算力税率',percent],
 share:['算力进项当期可抵比例|本期可抵比例|当期可抵比例|可抵扣比例|可抵比例|本期可抵|只能抵扣|只能抵|抵扣比例|可抵扣|能抵扣',percent],
 salesDelta:['未税销售增减|不含税销售增减|销售额增加|销售额减少|销售额增长|未税收入增加|未税收入减少|未税销售增加|未税销售减少',amount],
};
function patchFrom(q){
 const out={};
 for(const [k,[words,suffix]] of Object.entries(rules)){
   const m=q.match(new RegExp('('+words+')'+sep+numeric+suffix,'i'));
   if(!m)continue;
   let n=Number(m[2].replaceAll(',',''));
   if(!pctFields.has(k)){n*=({亿元:10000,万元:1,元:.0001}[m[3]]);if(k==='salesDelta'&&m[1].includes('减少'))n=-Math.abs(n);}
   out[k]=n;
 }
 if(/(?:抵扣|可抵|能抵|只能抵)(?:比例)?(?:为|是|到|剩|了)?\s*(?:一半|半数|五成)/.test(q))out.share=50;
 if(/(?:销项税率|销售税率)\s*(?:也)?不变/.test(q))delete out.output;
 if(/(?:销售额|收入|销量)(?:及税率)?\s*(?:保持)?不变/.test(q))out.salesDelta=0;
 if(/(?:完全|全部|永久)(?:不能|不可)(?:再)?抵扣/.test(q))out.share=0;
 return out;
}
function validatedScenario(value){
 if(!value||typeof value!=='object'||Array.isArray(value)||caseFields.some(k=>typeof value[k]!=='number'||!Number.isFinite(value[k])))throw Error('试算需要八个数值字段；金额用万元，税率和抵扣比例用 0–100。');
 return Object.fromEntries(caseFields.map(k=>[k,value[k]]));
}
function interpretScenario(question,body){
 if(body.scenario!==undefined)return {inputs:validatedScenario(body.scenario),from:'你填写的参数',assumptions:[]};
 const q=question.normalize('NFKC');
 const patch=patchFrom(q);const n=Object.keys(patch).length;
 if(!n)return null;
 const benchmarkNamed=/标准算例|默认算例|默认案例|原来的例子|原算例|刚才的例子/.test(q);
 const follow=/^\s*(?:那|如果|还|再|则|把)|沿用|上一个|上一题|刚才|其他(?:条件)?不变|仍然|只改|改成|改为|呢[？?]?$/.test(q);
 const lastContext=body.scenario_context;
 const past=(body.history||[]).at(-1)||'';
 const standardPast=/200\s*万元.{0,9}工资.{0,9}换.{0,9}算力|标准算例|默认算例/.test(past);
 let prior=null, from='你给的数字';
 if(n<caseFields.length&&follow&&lastContext!==undefined&&lastContext!==null){
    prior=validatedScenario(lastContext); from='沿用上一轮已算的条件';
 }else if(n<caseFields.length&&(benchmarkNamed||(follow&&standardPast))){
    prior=benchmark;from='沿用标准算例的条件';
 }
 if(!prior&&n<2&&!/试算|算一下|算税|应纳|缴多少|少交|怎么变|税负|本期能抵|只能抵|假设|改[为成]/.test(q))return null;
 const inputs={...(prior||{}),...patch};
 const assumptions=[];
 if(!own(inputs,'salesDelta')&&caseFields.filter(k=>k!=='salesDelta').every(k=>own(inputs,k))){
    inputs.salesDelta=0; assumptions.push('未给销售额变动，本次按未税销售额不变。');
 }
 const missing=caseFields.filter(k=>!own(inputs,k));
 if(!missing.length)return {inputs:validatedScenario(inputs),from,assumptions};
 return {missing,partial:inputs,from,assumptions};
}
function formatInputs(x) {
 return Object.entries(fieldLabels).map(([k,label])=>label+' '+x[k]+(pctFields.has(k)?'%':' 万元')).join('；')+'。';
}

// Data points are transcribed government releases. Each row is its own publication vintage.
// Total revenue/profit are RMB 100 million; exports are USD 100 million.
// Product/service/cloud shares use separate denominators. Null means not published in the release.
const industryRows=[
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
function industryReply(q,base,sourceRows,examples){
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
function reply(body){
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

function knowledgeCatalog(){return corpus.map(d=>({id:d.id, title:d.title, keywords:d.keys, lead:d.lead, sources:d.sourceIds, category:skillOf(d.id)?.name||'专题证据与实务'}));}
function knowledgeCounts(){return {topics:corpus.length,sources:Object.keys(sources).length,policies:Object.keys(policies).length,periods:industryRows.length,observations:industryRows.reduce((n,r)=>n+r.slice(3).filter(v=>typeof v==='number').length,0)};}

export {reply,knowledgeCatalog,knowledgeCounts,industryRows};
