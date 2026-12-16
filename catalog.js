const courses=[
  {folder:'analog', title:'模拟电子技术', count:7, aliases:'模电 模拟电路 模拟电子技术基础', color:'#afe4d9', topics:'二极管、放大电路、运算放大器、反馈与直流电源'},
  {folder:'signals', title:'信号与系统', count:4, aliases:'信号 信号系统 信号与系统分析', color:'#c2e5ff', topics:'时域分析、频域分析、复频域分析、信号采样与恢复'},
  {folder:'digital', title:'数字电子技术', count:5, aliases:'数电 数字电路 数字电子技术基础', color:'#ffd8a4', topics:'逻辑化简、门电路、组合逻辑、触发器与时序分析'},
  {folder:'physics', title:'大学物理', count:10, aliases:'大物 物理 大学物理学', color:'#d7d3ff', topics:'力学、热学、电磁学、波动光学、相对论与量子物理'},
  {folder:'calculus', title:'高等数学（上）', count:6, aliases:'高数 高数上 高等数学上册 微积分 微积分上', color:'#ffd3cc', topics:'极限与连续、微分、中值定理、积分与微分方程'},
  {folder:'linear', title:'线性代数', count:6, aliases:'线代 线性代数', color:'#d9eda8', topics:'行列式、矩阵、方程组、向量、特征值与二次型'},
  {folder:'calculus2', title:'高等数学（下）', count:6, aliases:'高数下 高等数学下册 微积分下 高数 微积分', color:'#bde5fd', topics:'多元微分、空间几何、重积分、曲线曲面积分与级数'},
  {folder:'probability', title:'概率论与数理统计', count:6, aliases:'概率 概统 概率统计 数理统计 概率论', color:'#ffdf9a', topics:'事件与分布、数字特征、抽样、参数估计与假设检验'},
  {folder:'circuits', title:'电路分析基础', count:7, aliases:'电路 电路原理 电路分析 电路基础', color:'#aedfcf', topics:'直流、交流、三相、暂态、复频域与传输线'},
  {folder:'c-language', title:'C 语言程序设计', count:6, aliases:'C C语言 C程序设计 编程 程序设计', color:'#cfcafa', topics:'输入输出、分支循环、递归、指针、数组和字符串'},
  {folder:'control', title:'自动控制原理', count:7, aliases:'自控 自动控制 控制原理 自动化', color:'#ffccbd', topics:'数学模型、时域、根轨迹、频率响应、校正与离散系统'},
  {folder:'structures', title:'数据结构', count:6, aliases:'数据结构与算法 算法 DS 链表 排序 408', color:'#bbebe1', topics:'线性表、栈与队列、二叉树、图、查找和排序'},
  {folder:'discrete', title:'离散数学', count:6, aliases:'离散 数理逻辑 集合论 图论', color:'#ffdf9a', topics:'命题与谓词逻辑、集合、关系、图论和代数系统'},
  {folder:'complex', title:'复变函数与积分变换', count:6, aliases:'复变 复变函数 复分析 积分变换', color:'#c2e2ff', topics:'复数、解析函数、洛朗级数、复积分、留数与积分变换'},
  {folder:'mechanics', title:'理论力学', count:7, aliases:'理力 理论力学 工程力学 静力学', color:'#f9ccbe', topics:'受力图、平衡、桁架、摩擦、运动学与动力学'},
  {folder:'dsp', title:'数字信号处理', count:7, aliases:'DSP 数字信号 数字滤波器 FFT DFT', color:'#d7d3ff', topics:'离散序列、Z 变换、DFT、FFT、IIR 与 FIR 滤波器'},
  {folder:'organization', title:'计算机组成原理', count:6, aliases:'计组 组成原理 计算机组成 408 CPU COA', color:'#a7e3d3', topics:'补码、浮点数、Cache、寻址、指令流水线与总线'},
  {folder:'os', title:'操作系统', count:6, aliases:'操作系统原理 OS 408 进程调度', color:'#ffd89e', topics:'进程调度、同步互斥、银行家算法、页面置换与文件管理'},
  {folder:'network', title:'计算机网络', count:6, aliases:'计网 网络原理 408 TCP/IP CN', color:'#bbdeff', topics:'分层、链路、子网划分、路由、TCP 与应用层'},
  {folder:'materials', title:'材料力学', count:6, aliases:'材力 材料力学 工程力学 材料力学基础', color:'#ffccbd', topics:'轴向拉压、扭转、剪力图、弯矩图、梁变形与压杆稳定'},
  {folder:'communication', title:'通信原理', count:6, aliases:'通原 通信 通讯原理 数字通信', color:'#d7d3ff', topics:'信息熵、信道容量、PCM、复用、基带、数字调制与纠错'},
  {folder:'database', title:'数据库系统概论', count:6, aliases:'数据库原理 DBMS SQL 关系数据库 计科', color:'#afe6d3', topics:'关系代数、SQL 查询、范式分解、事务调度与 ER 图'},
  {folder:'design', title:'机械设计基础', count:6, aliases:'机设 机械原理 机械设计基础 机原', color:'#ffd699', topics:'机构自由度、四杆、凸轮、齿轮、带传动、轴与轴承'},
  {folder:'numerical', title:'数值分析', count:6, aliases:'计算方法 数值计算 数分计算 数值方法', color:'#c4deff', topics:'误差、方程组、插值与拟合、数值积分、迭代和微分方程'},
  {folder:'mcu', title:'单片机原理及应用', count:6, aliases:'单片机 51单片机 8051 MCS-51 MCU 汇编', color:'#ffd3bf', topics:'经典 8051、汇编跟踪、中断、定时器、串口、键盘与显示'},
  {folder:'drawing', title:'工程制图', count:6, aliases:'工程图学 机械制图 工图 制图 三视图', color:'#ccc9ff', topics:'正投影、曲面立体、截交线、组合体、剖视图与零件图'},
  {folder:'python', title:'Python 程序设计', count:6, aliases:'Python语言 Python编程 Python程序设计 py', color:'#ffe3a0', topics:'基本语法、容器、循环、函数、模块、异常与文件'},
  {folder:'operations', title:'运筹学', count:6, aliases:'运筹 最优化 OR 规划论', color:'#a9e5d6', topics:'线性规划、单纯形法、对偶、运输、动态规划与网络分析'},
  {folder:'highfreq', title:'高频电子线路', count:6, aliases:'高频 高频电子电路 通信电子线路 高频电路 高频电子技术', color:'#f6c7b7', topics:'LC 谐振、功率放大、振荡、调幅、角度调制与变频'},
  {folder:'fluids', title:'流体力学', count:6, aliases:'流力 工程流体力学 流体力学基础', color:'#adddff', topics:'黏性、静水压强、连续性、伯努利方程、出流与相似准则'},
  {folder:'fields', title:'电磁场与电磁波', count:6, aliases:'电磁场 电磁波 场论 电磁场理论', color:'#cecbff', topics:'矢量分析、静电场、静磁场、麦克斯韦方程与电磁波'},
  {folder:'power', title:'电力电子技术', count:6, aliases:'电力电子 电力电子学 电力电子变换技术 电气', color:'#b6e8d4', topics:'器件、整流、逆变、直流斩波、交流调压与 PWM'},
  {folder:'java', title:'Java 语言程序设计', count:6, aliases:'Java程序设计 Java语言 Java编程 面向对象程序设计', color:'#fed6ad', topics:'数组、字符串、对象、继承、异常、集合与多线程'},
  {folder:'micro', title:'微观经济学', count:6, aliases:'微经 微观 西方经济学 供需曲线 消费者剩余', color:'#abe5d6', topics:'供求均衡、弹性、消费者选择、成本与市场结构', demo:'index.html?mode=all#unit4', action:'拖动供需曲线'},
  {folder:'macro', title:'宏观经济学', count:6, aliases:'宏经 宏观 西方经济学 IS-LM GDP AD-AS', color:'#bcdfff', topics:'国民收入、乘数、IS-LM、总需求与总供给', demo:'chapter5.html?mode=all#unit2', action:'调节 IS-LM'},
  {folder:'accounting', title:'基础会计', count:6, aliases:'基础会计学 会计学原理 会计基础 初级会计 借贷记账 会计分录', color:'#ffda9d', topics:'借贷记账、筹资、采购、生产、销售与结账', demo:'index.html?mode=all#unit6', action:'试填会计分录'},
  {folder:'finance', title:'财务管理', count:6, aliases:'财管 财务管理学 货币时间价值 年金 复利 WACC', color:'#ffd2c6', topics:'现值与终值、年金、资本成本与财务比率', demo:'chapter2.html?mode=all#unit2', action:'试算现值和终值'},
  {folder:'econometrics', title:'计量经济学', count:6, aliases:'计量 回归分析 OLS 最小二乘 散点图', color:'#d2cbff', topics:'线性回归、拟合优度、假设检验与模型诊断', demo:'chapter2.html?mode=all#unit3', action:'拖动回归散点'},
  {folder:'statistics', title:'统计学', count:6, aliases:'经管统计 统计学原理 描述统计 数据分析 统计推断 我家陈生生', color:'#afe5d5', topics:'数据描述、抽样估计、假设检验、方差分析与回归', demo:'chapter2.html?mode=all#unit3', action:'拖动样本点'},
  {folder:'management', title:'管理学', count:6, aliases:'管理学原理 管理学基础 马工程 管理决策 组织行为 数学建模老哥', color:'#ffd79d', topics:'决策、组织设计、领导、激励、控制与创新', demo:'chapter4.html?mode=all#unit3', action:'当一周经理'},
  {folder:'intermediate', title:'中级财务会计', count:6, aliases:'中财 中级会计 中级财会 财务会计学 固定资产 数学建模老哥', color:'#c8dfff', topics:'存货计价、应收款、长期投资、固定资产与利润', demo:'chapter4.html?mode=all#unit3', action:'试算折旧和减值'},
  {folder:'publicfinance', title:'财政学', count:6, aliases:'公共财政概论 公共财政学 公共经济学 政府预算 初坠_', color:'#ffcfc7', topics:'公共品、支出分类、税收、公债与财政政策', demo:'chapter5.html?mode=all#unit3', action:'分配预算'},
  {folder:'marketing', title:'市场营销学', count:6, aliases:'市场营销 营销学 营销管理 4P STP 奶茶店 顾朗清_Sandrine', color:'#ffd3ae', topics:'消费者行为、市场定位、产品、定价、渠道与促销', demo:'chapter5.html?mode=all#unit3', action:'经营奶茶店'},
  {folder:'trade', title:'国际经济学', count:6, aliases:'国际贸易理论 国经 比较优势 关税 国际经济学贸易部分 数学建模老哥', color:'#b8e4ff', topics:'侧重国际贸易，涵盖比较优势、关税与经济一体化', demo:'chapter5.html?mode=all#unit3', action:'模拟两国贸易'},
  {folder:'audit', title:'审计学', count:6, aliases:'审计 财务报表审计 审计实务 查账 风险评估 期末加油站', color:'#c9c7ff', topics:'审计认定、重要性、证据、抽样、业务循环与报告', demo:'chapter5.html?mode=all#unit3', action:'查账找错'},
  {folder:'managerial', title:'管理会计', count:6, aliases:'管理会计学 管会 本量利 盈亏平衡点 边际贡献 高数帮', color:'#bbebde', topics:'成本性态、变动成本法、保本分析与经营决策', demo:'chapter4.html?mode=all#unit3', action:'试算保本点'},
  {folder:'cost', title:'成本会计', count:6, aliases:'成本会计学 成本核算 约当产量 分步法 成会 绩满满', color:'#ffe59c', topics:'费用分配、约当产量、品种法、分批法与分步法', demo:'chapter3.html?mode=all#unit3', action:'分配生产成本'},
  {folder:'banking', title:'金融学', count:6, aliases:'货币银行学 货币金融学 金融学原理 央行 存款准备金 期末加油站', color:'#b3e6e8', topics:'利率、信用、商业银行、货币创造与货币政策', demo:'chapter4.html?mode=all#unit3', action:'模拟货币创造'},
  {folder:'marx', title:'马克思主义基本原理', count:6, aliases:'马原 马克思主义基本原理概论 马克思 马哲 番茄小詹学姐', color:'#ffd99f', topics:'辩证法、实践、社会历史、商品与剩余价值', demo:'chapter4.html?mode=all#unit5', action:'拆解工作日'},
  {folder:'history', title:'中国近现代史纲要', count:6, aliases:'近代史 近现代史 史纲 中国近代史纲要 景天学长', color:'#fbc8b9', topics:'时间线、历史转折与材料题中的因果关系', demo:'chapter2.html?mode=all#unit3', action:'还原时间轴'},
  {folder:'ethics', title:'思想道德与法治', count:6, aliases:'思修 思法 思想道德修养与法律基础 景天学长', color:'#bce5cf', topics:'人生观、理想信念、价值观、道德与法治', demo:'chapter4.html?mode=all#unit3', action:'给价值观分组'},
  {folder:'mao', title:'毛泽东思想和中国特色社会主义理论体系概论', count:6, aliases:'毛概 毛中特 毛泽东思想 邓小平理论 景天学长', color:'#ffd0bc', topics:'理论形成、革命道路、社会主义建设与改革', demo:'chapter3.html?mode=all#unit3', action:'拼出一化三改'},
  {folder:'psychology', title:'普通心理学', count:6, aliases:'普心 心理学 记忆力 数学建模老哥', color:'#e0d3ff', topics:'注意、感觉、知觉、记忆与想象', demo:'chapter5.html?mode=all#unit3', action:'挑战短时记忆'},
  {folder:'edpsych', title:'教育心理学', count:6, aliases:'教心 教育学心理学 教心学 备考_期末加油站', color:'#b3e5f6', topics:'学习理论、动机、技能、问题解决与品德', demo:'chapter2.html?mode=all#unit3', action:'当一次班主任'},
  {folder:'anatomy', title:'系统解剖学', count:6, aliases:'系解 解剖学 人体解剖学 血液循环 数学建模老哥', color:'#f9c3be', topics:'运动、内脏、脉管、感觉器与神经系统', demo:'chapter4.html?mode=all#unit6', action:'追踪血液循环'},
  {folder:'biochem', title:'生物化学', count:6, aliases:'生化 医学生物化学 糖代谢 数学建模老哥', color:'#b3e6d7', topics:'蛋白质、核酸、酶与物质代谢', demo:'chapter3.html?mode=all#unit4', action:'调节酶促曲线'},
  {folder:'cell', title:'细胞生物学', count:6, aliases:'细生 细胞生物 细胞器 数学建模老哥', color:'#c8e2ff', topics:'膜运输、细胞器、信号转导与细胞周期', demo:'chapter3.html?mode=all#unit3', action:'探索细胞'},
  {folder:'criminal', title:'刑法总论', count:6, aliases:'刑法 刑总 刑法学 犯罪论 数学建模老哥', color:'#ffd9b2', topics:'犯罪构成、停止形态、共同犯罪与刑罚', demo:'chapter4.html?mode=all#unit3', action:'推演案件进程'},
  {folder:'civil', title:'民法学总论', count:6, aliases:'民法 民总 民法总论 民法典 数学建模老哥', color:'#c4e8dc', topics:'民事主体、法律行为、代理、责任与时效', demo:'chapter3.html?mode=all#unit3', action:'判断交易效力'},
  {folder:'jurisprudence', title:'法理学', count:6, aliases:'法理 法律基础 法学理论 数学建模老哥', color:'#d9d3fa', topics:'法的价值与效力、法律关系、解释与推理', demo:'chapter6.html?mode=all#unit6', action:'辨认解释方法'},
  {folder:'cpp', title:'C++ 程序设计', count:6, aliases:'C++ C加加 CPP 面向对象程序设计 数学建模老哥', color:'#ace0f4', topics:'表达式、循环、数组、指针、类与多态', demo:'chapter2.html?mode=all#unit4', action:'单步运行循环'},
  {folder:'ml', title:'机器学习', count:6, aliases:'ML Machine Learning 机器学习基础 聚类 数学建模老哥', color:'#bfebd2', topics:'分类指标、逻辑回归、决策树、支持向量机与聚类', demo:'chapter6.html?mode=all#unit3', action:'动手分簇'},
  {folder:'gametheory', title:'博弈论', count:6, aliases:'博弈 纳什均衡 囚徒困境 数学建模老哥', color:'#ffe2a6', topics:'支付矩阵、混合策略、动态博弈与信念更新', demo:'chapter2.html?mode=all#unit4', action:'模拟价格战'},
  {folder:'modern', title:'现代汉语（上）', count:6, aliases:'现汉 现代汉语上 汉语言文学 语音 词汇 期末心想事陈老师', color:'#b9dfef', topics:'语音、文字、构词、词义与词汇辨析', demo:'chapter2.html?mode=all#unit5', action:'拼出音节结构'},
  {folder:'ancient', title:'古代汉语（上）', count:6, aliases:'古汉 古代汉语上 文言文 断句 翻译 期末心想事陈老师', color:'#f6d0ae', topics:'古今词义、汉字、句式、活用与翻译', demo:'chapter6.html?mode=all#unit5', action:'辨认词类活用'},
  {folder:'media', title:'传播学', count:6, aliases:'传播 传播学教程 郭庆光 新传 绩满满', color:'#bce6d5', topics:'传播过程、受众、媒介效果与研究方法', demo:'chapter3.html?mode=all#unit5', action:'区分传播噪声'},
  {folder:'arts', title:'艺术学概论', count:6, aliases:'艺术概论 艺概 艺术学 彭吉象 马工程 桃子美术考研', color:'#e0d0ef', topics:'艺术特征、创作、作品与鉴赏论述', demo:'chapter5.html?mode=all#unit5', action:'拆解作品分析'},
  {folder:'education', title:'教育学原理', count:6, aliases:'教育学 教原 教育基础 教师 备考_期末加油站', color:'#ffe1a3', topics:'教育目的、制度、课程、教学与德育', demo:'chapter4.html?mode=all#unit5', action:'处理课堂情境'},
  {folder:'development', title:'发展心理学', count:6, aliases:'发心 儿童发展 心理发展 毕生发展 数学建模老哥', color:'#c8d9fa', topics:'研究设计、认知、人格与毕生发展', demo:'chapter3.html?mode=all#unit5', action:'辨认发展线索'},
  {folder:'sociology', title:'社会学概论', count:6, aliases:'社会学 社概 社会角色 社会调查 梁佑白', color:'#b9e7de', topics:'社会化、群体、分层、变迁与调查', demo:'chapter6.html?mode=all#unit5', action:'设计分层抽样'},
  {folder:'logic', title:'逻辑学', count:6, aliases:'逻辑学导论 形式逻辑 真值表 三段论 绩满满', color:'#ffd3ba', topics:'概念、直言命题、命题逻辑与推理', demo:'chapter5.html?mode=all#unit5', action:'检验蕴涵真值'},
  {folder:'physiology', title:'生理学', count:6, aliases:'生理 医学生理学 反馈调节 医学小诗酒', color:'#fccac1', topics:'膜电位、循环、呼吸、肾脏与内分泌', demo:'chapter3.html?mode=all#unit5', action:'计算心输出量'},
  {folder:'pathology', title:'病理学', count:6, aliases:'病理 病变 炎症 肿瘤 医学 乐智教学', color:'#e6d0f4', topics:'细胞损伤、血流障碍、炎症与肿瘤', demo:'chapter4.html?mode=all#unit5', action:'推演炎症过程'},
  {folder:'pharmacology', title:'药理学', count:6, aliases:'药理 药物代谢动力学 量效关系 医学小诗酒', color:'#c3e5d6', topics:'药代、药效、自主神经与常见药物机制', demo:'chapter2.html?mode=all#unit5', action:'观察一级消除'},
  {folder:'inorganic', title:'无机化学', count:6, aliases:'无机 普通无机化学 化学平衡 配位 蜂考', color:'#bbdcf4', topics:'热化学、平衡、结构、电化学与元素', demo:'chapter3.html?mode=all#unit5', action:'判断平衡方向'},
  {folder:'organic', title:'有机化学', count:6, aliases:'有机 官能团 反应机理 有机合成 小小米晨o', color:'#ffd9a7', topics:'结构、立体化学、取代消除与合成', demo:'chapter3.html?mode=all#unit5', action:'拼出加成步骤'},
  {folder:'analytical', title:'分析化学', count:6, aliases:'分析 滴定 定量分析 酸碱滴定 蜂考', color:'#b6e7d4', topics:'误差、四类滴定、重量与吸光分析', demo:'chapter2.html?mode=all#unit5', action:'完成滴定计算'},
  {folder:'physchem', title:'物理化学', count:6, aliases:'物化 热力学 相图 电化学 动力学 蜂考', color:'#d6d3fa', topics:'热力学、化学平衡、相平衡与动力学', demo:'chapter5.html?mode=all#unit5', action:'操作杠杆规则'},
  {folder:'english', title:'大学英语', count:6, aliases:'大英 英语 语法 阅读理解 写作 慕课期末加油站', color:'#afdfef', topics:'词形与搭配、从句与非谓语、听力线索与完形衔接', demo:'chapter3.html?mode=all#unit5', action:'把疑问句放进句子里'},
  {folder:'itbase', title:'大学计算机基础', count:6, aliases:'大计基 计基 计算机文化基础 Office Excel 计算机二级小黑课堂', color:'#ffe29c', topics:'进制与机器数、操作系统与文件管理、Excel公式与统计', demo:'index.html?mode=all#unit5', action:'八盏灯拼出一个字节'},
  {folder:'modern2', title:'现代汉语（下）', count:6, aliases:'现汉下 现代汉语下 汉语言文学 语法 修辞 期末心想事陈老师', color:'#f7bec6', topics:'实词与虚词、句法成分与语义、复句关系与病句', demo:'chapter2.html?mode=all#unit5', action:'一刀切开短语层次'},
  {folder:'ancient2', title:'古代汉语（下）', count:6, aliases:'古汉下 古代汉语下 音韵 训诂 格律 麦片学姐-自闭麦片', color:'#c2e8d9', topics:'声韵调与反切、训诂术语与古注、近体诗体式与用韵', demo:'chapter6.html?mode=all#unit5', action:'动手排一首五绝的平仄'},
  {folder:'literature', title:'中国古代文学史', count:6, aliases:'古代文学 古文史 中国文学史 青宁书生', color:'#f9ceb2', topics:'先秦诗文、魏晋南北朝文学、宋词与宋代诗文', demo:'chapter6.html?mode=all#unit5', action:'把八部作品放回时间轴'},
  {folder:'news', title:'新闻学概论', count:6, aliases:'新闻学 新闻理论 新闻传播 高顿绩优', color:'#cecbfa', topics:'新闻与事实、新闻真实与采访核实、媒介功能与传播效果', demo:'chapter4.html?mode=all#unit5', action:'改出一条准确的新闻标题'},
  {folder:'constitution', title:'宪法学', count:6, aliases:'宪法 中国宪法 国家机构 大学生自救指南', color:'#b2dfed', topics:'宪法与国家制度、基本权利与义务、地方与自治', demo:'chapter2.html?mode=all#unit5', action:'镇人大选举计票台'},
  {folder:'civpro', title:'民事诉讼法', count:6, aliases:'民诉 民诉法 民事诉讼法学 期末加油站', color:'#fdd68f', topics:'起诉与诉的类型、当事人与代理、一审程序与调解', demo:'chapter5.html?mode=all#unit5', action:'一笔货款走哪种程序'},
  {folder:'crimpro', title:'刑事诉讼法', count:6, aliases:'刑诉 刑诉法 刑事诉讼法学 期末心想事陈老师', color:'#b2e7d8', topics:'程序与机关、证据与证明、起诉与一审', demo:'chapter3.html?mode=all#unit5', action:'模拟法庭的证据审查'},
  {folder:'immunity', title:'医学免疫学', count:6, aliases:'免疫 免疫学 抗体 抗原 数学建模老哥', color:'#ffc4b1', topics:'免疫系统地图、抗体与补体、应答与记忆', demo:'chapter2.html?mode=all#unit5', action:'派出免疫细胞'},
  {folder:'histo', title:'组织学与胚胎学', count:6, aliases:'组胚 组织学 胚胎学 切片 期末加油站', color:'#d7cdfc', topics:'上皮识图、肌肉与神经、内脏切片定位', demo:'index.html?mode=all#unit5', action:'辨认上皮切片'},
  {folder:'genetics', title:'遗传学', count:6, aliases:'普通遗传学 孟德尔 系谱图 期末心想事陈老师', color:'#b3e5cd', topics:'染色体与减数分裂、自由组合与概率、连锁与重组', demo:'chapter4.html?mode=all#unit5', action:'推演家系概率'},
  {folder:'edresearch', title:'教育研究方法', count:6, aliases:'教育科学研究方法 教育科研 教研 教育学小羽学姐', color:'#b9dffa', topics:'选题与文献、问卷与测量、观察与质性研究', demo:'chapter4.html?mode=all#unit5', action:'给教学实验找漏洞'},
  {folder:'socialpsych', title:'社会心理学', count:6, aliases:'社心 社会心理 从众 数学建模老哥', color:'#ffdaa3', topics:'社会心理学与研究设计、态度与说服、群体表现与决策', demo:'chapter4.html?mode=all#unit5', action:'同样改选甲，动机有何不同'},
  {folder:'compiler', title:'编译原理', count:6, aliases:'编译 语法分析 自动机 废物点心v', color:'#b2e0d6', topics:'词法分析与正规式、文法与推导、LR自底向上分析', demo:'chapter2.html?mode=all#unit5', action:'跟着输入串走自动机'},
  {folder:'software', title:'软件工程', count:6, aliases:'软工 UML 软件工程导论 数学建模老哥', color:'#f7bed4', topics:'软件过程与开发模型、结构化分析与设计、测试设计与覆盖率', demo:'chapter4.html?mode=all#unit5', action:'给选课类图标上多重性'},
  {folder:'thermo', title:'工程热力学', count:6, aliases:'工热 热力学 热机 薪火能动考研', color:'#ffe58d', topics:'系统与理想气体、理想气体典型过程、第二定律与熵', demo:'chapter3.html?mode=all#unit5', action:'拖动终态，读出 p-V 图里的功'},
  {folder:'motors', title:'电机学', count:6, aliases:'电机 电机与拖动 变压器 电分君考研', color:'#bfe0ff', topics:'磁路与电磁感应、三相绕组与旋转磁场、直流电机', demo:'chapter3.html?mode=all#unit5', action:'旋转磁场转一圈要多久'},
  {folder:'hr', title:'人力资源管理', count:6, aliases:'人力 人资 HR 招聘 绩效 GUO_期末不挂科', color:'#f7c9af', topics:'人力资源规划、招聘与甄选、绩效管理', demo:'chapter3.html?mode=all#unit5', action:'客服招聘评分室'},
  {folder:'econlaw', title:'经济法', count:6, aliases:'经济法学 市场规制 考研你终硕', color:'#b4dfda', topics:'经济法与政府调控、反不正当竞争法、产品质量与电商', demo:'chapter4.html?mode=all#unit5', action:'消费纠纷退赔账单'},
  {folder:'heat', title:'传热学', count:6, aliases:'传热 热传导 热阻 薪火能动考研', color:'#fdc4bf', topics:'传热基础与能量平衡、非稳态导热、热辐射', demo:'chapter2.html?mode=all#unit5', action:'双层墙的温度降在哪里'}
];
const categories = {
  '数学与基础科学': ['calculus','calculus2','linear','probability','physics','complex','numerical','operations'],
  '计算机与编程': ['c-language','python','java','structures','discrete','organization','os','network','database','cpp', 'ml', 'compiler', 'software'],
  '电子信息与通信': ['analog','digital','signals','dsp','communication','highfreq','fields','mcu'],
  '电气与自动化': ['circuits','control','power', 'motors'],
  '机械与工程': ['mechanics','materials','design','drawing','fluids', 'thermo', 'heat'],
  '经济与管理': ['micro','macro','accounting','finance','econometrics','statistics','management','intermediate','publicfinance','marketing','trade','audit','managerial','cost','banking','gametheory', 'hr'],
  '公共必修': ['marx', 'history', 'ethics', 'mao', 'english', 'itbase'],
  '教育与心理': ['psychology', 'edpsych', 'education', 'development', 'edresearch', 'socialpsych'],
  '医学与生命科学': ['anatomy', 'biochem', 'cell', 'physiology', 'pathology', 'pharmacology', 'immunity', 'histo', 'genetics'],
  '法学': ['criminal', 'civil', 'jurisprudence', 'constitution', 'civpro', 'crimpro', 'econlaw'],
  '中文与传媒': ['modern', 'ancient', 'media', 'modern2', 'ancient2', 'literature', 'news'],
  '艺术与设计': ['arts'],
  '社会科学': ['sociology', 'logic'],
  '化学': ['inorganic', 'organic', 'analytical', 'physchem']
};
// 学院间可以共享基础课，正式学科分类仍保持一课一类。
const faculties={
  '全校公共课':categories['公共必修'],
  '数学与物理学院':categories['数学与基础科学'],
  '计算机学院':[...categories['计算机与编程'],'linear','probability','itbase'],
  '电子信息学院':[...categories['电子信息与通信'],'circuits','control'],
  '电气与自动化学院':[...categories['电气与自动化'],'analog','digital','mcu'],
  '机械与能源学院':[...categories['机械与工程'],'motors','physics'],
  '经管学院':[...categories['经济与管理'],'econlaw','operations'],
  '法学院':categories['法学'],
  '医学院':[...categories['医学与生命科学'],'organic'],
  '生命科学学院':['genetics','biochem','cell','immunity','physiology','organic'],
  '文学院':['ancient','ancient2','modern','modern2','literature'],
  '新闻与传播学院':['news','media','sociology','socialpsych'],
  '教育与心理学院':categories['教育与心理'],
  '艺术与设计学院':['arts','media','drawing'],
  '社会科学学院':[...categories['社会科学'],'socialpsych','edresearch'],
  '化学与化工学院':[...categories['化学'],'thermo','heat','fluids']
};
const catalog=document.getElementById('catalog');
const subject=document.getElementById('subject');
const planForm=document.getElementById('plan');
const filters=document.getElementById('categories');
const byId=new Map(courses.map(c=>[c.folder,c]));
const saved=sprint.recent();
const current=params.get('course');
subject.innerHTML=Object.entries(categories).map(([name,ids])=>
  '<optgroup label="'+name+'">'+ids.map(id=>'<option value="'+id+'">'+byId.get(id).title+'</option>').join('')+'</optgroup>'
).join('');
subject.value=byId.has(current)?current:byId.has(saved?.folder)?saved.folder:courses[0].folder;
planForm.querySelector('.times').innerHTML=sprint.radios(saved?.time || '120');
filters.innerHTML=['全部课程',...Object.keys(categories)].map((name,i)=>
  '<button type="button" aria-pressed="'+(i===0)+'" data-filter="'+(i?name:'')+'">'+name+'</button>'
).join('');
const clockIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8.6"/><path d="M3 6l4-4m10 0 4 4m-9 2v5l3 2"/></svg>';
catalog.insertAdjacentHTML('beforeend',courses.map(({folder,title,count,color,topics,demo,action},i)=>`
  <article id="course-${folder}" data-folder="${folder}" aria-label="${title}">
    <img width="490" height="180" ${i>5?'loading="lazy"':''} style="background:${color}" src="${folder}/cover.svg" alt="">
    <section>
      <div class="meta"><span>${count} 章 · ${count*6} 个知识点</span><a href="${folder}/review.html?mode=all">考前总复习 ↗</a></div>
      <h3>${title}${demo?`<a class="demo-link" href="${folder}/${demo}">${action} ↗</a>`:''}</h3>
      <p>${topics}</p>
      <div class="actions">
        <a class="fast">${clockIcon}明天就考</a>
        <a href="${folder}/index.html?mode=challenge">闯关模式</a>
        <a href="${folder}/index.html?mode=all">全部展示</a>
      </div>
    </section>
  </article>`).join(''));

function updateLinks(){
  const time=planForm.elements.time.value;
  for(const card of catalog.querySelectorAll("article[data-folder]"))card.querySelector('.fast').href=sprint.url(card.dataset.folder,time);
}
function showRecent(){
  const last=sprint.recent(), box=document.getElementById('recent');
  box.hidden=!byId.has(last?.folder);
  if(box.hidden)return;
  const label=last.count===last.total?'回顾路线':'继续复习';
  box.innerHTML='<b></b><a href="'+sprint.url(last.folder,last.time)+'">'+label+' →</a>';
  box.firstChild.textContent=byId.get(last.folder).title+' · '+sprint.times[last.time][0]+' · 已完成 '+last.count+'/'+last.total;
}
planForm.addEventListener('change',updateLinks);
window.addEventListener('pageshow',()=>{showRecent();updateLinks()});
window.addEventListener('storage',showRecent);
showRecent();
updateLinks();
