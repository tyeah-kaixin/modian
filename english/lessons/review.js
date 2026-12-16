const chapters=[
  [
    "词形与搭配",
    "名词位置 · 形容词位置 · 副词修饰 · 否定前缀 · 固定介词 · 动宾搭配",
    "物主代词后可接名词作中心语。<br>系动词后用形容词描述主语状态。<br>修饰动作方式常用副词。<br>un- 常表示否定，如 unfair 不公平的。<br>depend on 表示依靠，belong to 表示属于。<br>做决定用 make a decision，取得进步用 make progress。",
    "改为 We chose with great ___ 呢？ 介词后由 great 修饰名词，填 care。",
    6,
    5
  ],
  [
    "谓语与时间线",
    "主谓一致 · 一般过去时 · 进行时 · 现在完成时 · 过去完成时 · 被动语态",
    "一般现在时中第三人称单数实义动词常加 s。<br>明确结束的过去时间常配一般过去时。<br>be 加现在分词表示正在进行。<br>从过去延续到现在可用 have 或 has 加过去分词。<br>在过去某个时刻之前已完成用 had 加过去分词。<br>主语承受动作时常用 be 加过去分词。",
    "若主语改为 One of the boxes？ 中心词是 One，谓语用 was delivered。",
    6,
    5
  ],
  [
    "从句与非谓语",
    "关系代词 · 关系副词 · 宾语从句 · 不定式表目的 · 动名词作宾语 · 分词作定语",
    "先行词是人且在从句作主语，可用 who。<br>从句主干完整且缺地点状语时可用 where。<br>嵌入句中的疑问内容常用陈述语序。<br>用 to do 回答做某事是为了什么。<br>enjoy、avoid 后动作用 doing。<br>主动进行常用 doing，被动完成常用过去分词。",
    "能只删 who 吗？ 不能。它作从句主语，简写还要把 volunteers 改为 volunteering。",
    6,
    5
  ],
  [
    "段落阅读与推断",
    "主旨概括 · 细节定位 · 代词指代 · 语境猜词 · 态度识别 · 推断边界",
    "找能覆盖各句共同内容的选项。<br>圈定时间、对象及其对应数字。<br>代词要与所指对象在单复数和语义上相容。<br>解释、举例或反义关系能提示词义。<br>评价词和保留语气共同表示态度。<br>只能推出文本支持的结论。",
    "若补充 Average waits fell from 20 to 8 minutes 呢？ 平均等待缩短 12 分钟，仍需等位与有所改善可以同时成立。",
    6,
    5
  ],
  [
    "听力线索与完形衔接",
    "数字更正 · 委婉建议 · 转折让步 · 因果顺序 · 递进举例 · 条件关系",
    "听到 sorry、I mean 时留意随后修正的内容。<br>Why don&#x27;t we 加动词常用来提议。<br>although 引导让步从句，but 连接转折分句。<br>because 引出原因，so 引出结果。<br>also 补充同类信息，for example 引出实例。<br>表示未来的真实条件时，if 从句常用一般现在时。",
    "若最后回答改为 Sorry, I can&#x27;t 呢？ 十点十五分尚未得到双方同意。",
    6,
    5
  ],
  [
    "翻译与应用写作",
    "时间介词 · 汉译英主语 · 比较表达 · 礼貌请求 · 平行结构 · 邮件目的",
    "具体某天用 on，钟点用 at，月份用 in。<br>“有某物”可用 there be，be 随其后名词变化。<br>比较两者常用比较级加 than。<br>Could you please 后跟动词原形。<br>并列动作尽量保持相同形式。<br>主题行点明事项，首句交代写信目的。",
    "若改为请同学分享笔记？ Could you please share your notes with me?",
    6,
    5
  ]
];
const prompts=[
  "Our team made a ___ (care) choice and checked every detail ___ (care). 用同一词根填空。",
  "改错 The boxes near the door was delivered yesterday. 说明两处判断依据。",
  "合并两句 I met a student. She volunteers at the museum. 再给出省去关系词的简写。",
  "The café added six tables in May. Yet students still waited outside at noon. 能否断定扩容毫无作用？",
  "读模拟听力 Let&#x27;s meet at nine. Actually, the lab opens at ten. How about ten fifteen? Fine. 推出会面时间和改约原因。",
  "用两句英文向老师请假，说明周五因看牙缺课并索要讲义。"
];
const shortAnswers=[
  "choice 是名词，要用形容词修饰。<br>第二空说明如何检查，用副词。<br>答案为 careful 和 carefully，表示选择慎重、检查仔细。",
  "去掉地点修饰语 near the door，主语中心词是 boxes。<br>yesterday 指过去，箱子是被递送的对象。<br>改为 The boxes near the door were delivered yesterday.",
  "两句共有成分是 a student 和 She。<br>用 who 代替从句主语并紧跟先行词。<br>完整句为 I met a student who volunteers at the museum. 简写用 a student volunteering at the museum。",
  "首句交代新增六桌。<br>yet 后只说中午仍需等位，未给前后等待时长。<br>不能。只可断定扩容后中午仍有排队现象。",
  "先记原提议九点。<br>Actually 引出更正，十点为开门时间。<br>双方接受十点十五分见面，因为实验室十点才开门。",
  "说明日期、缺课和原因。<br>用 Could you please 提出请求。<br>I will miss class on Friday because I have a dental appointment. Could you please send me the handout?"
];
const mixed=[
  [
    "通知改写",
    "通知改写 · 综合题",
    "把 The club moved the talk to Friday. 改为以 The talk 开头的被动句。",
    [
      "宾语 the talk 提到句首。",
      "保留过去时，主语单数用 was。",
      "The talk was moved to Friday by the club."
    ],
    "按上面三步分别给 3、4、3 分。重点核对最后一步：The talk was moved to Friday by the club."
  ],
  [
    "阅读与计算",
    "阅读与计算 · 综合题",
    "Sales rose from 80 to 100, but costs doubled from 30. 同单位且利润等于销售额减成本，利润变了多少？",
    [
      "原利润为 80 减 30，得 50。",
      "新成本为 60，新利润为 40。",
      "利润下降 10，销售额上升不能直接推出利润上升。"
    ],
    "按上面三步分别给 3、4、3 分。重点核对最后一步：利润下降 10，销售额上升不能直接推出利润上升。"
  ],
  [
    "活动邀约",
    "活动邀约 · 综合题",
    "写两句英文邀请朋友周六下午两点在校门集合，若下雨就改到大厅。",
    [
      "邀请用 Would you like to meet。",
      "地点用 at the school gate，条件从句用 rains。",
      "Would you like to meet at the school gate at 2 p.m. on Saturday? If it rains, we&#x27;ll meet in the hall."
    ],
    "按上面三步分别给 3、4、3 分。重点核对最后一步：Would you like to meet at the school gate at 2 p.m. on Saturday? If it rains, we&#x27;ll meet in the hall."
  ]
];
const quiz=[
  [
    "We must ___ a decision.",
    [
      "put",
      "make",
      "do"
    ],
    1,
    "make。 做决定用 make a decision，取得进步用 make progress。",
    0,
    6
  ],
  [
    "The door ___ by a guard yesterday.",
    [
      "is locking",
      "was locked",
      "locked"
    ],
    1,
    "was locked。 主语承受动作时常用 be 加过去分词。",
    1,
    6
  ],
  [
    "The note ___ by Lee is short.",
    [
      "wrote",
      "writing",
      "written"
    ],
    2,
    "written。 主动进行常用 doing，被动完成常用过去分词。",
    2,
    6
  ],
  [
    "Some seats were empty. 能确定什么？",
    [
      "全场无人",
      "过半空置",
      "有空位"
    ],
    2,
    "有空位。 只能推出文本支持的结论。",
    3,
    6
  ],
  [
    "If it ___ tomorrow, we&#x27;ll stay in.",
    [
      "rains",
      "will rain",
      "rained yesterday"
    ],
    0,
    "rains。 表示未来的真实条件时，if 从句常用一般现在时。",
    4,
    6
  ],
  [
    "申请延长作业期限用哪个主题？",
    [
      "Meeting Minutes",
      "Thanks for Your Feedback",
      "Request for an Extension"
    ],
    2,
    "Request for an Extension。 主题行点明事项，首句交代写信目的。",
    5,
    6
  ],
  [
    "By the time I arrived, the lecture ___ already begun.",
    [
      "will have",
      "had",
      "has"
    ],
    1,
    "讲座开始早于抵达，过去的过去用过去完成时。",
    1,
    5
  ]
];
const contrasts=[
  [
    "词形与搭配 · 换个条件",
    "Our team made a ___ (care) choice and checked every detail ___ (care). 用同一词根填空。<br>原题　答案为 careful 和 carefully，表示选择慎重、检查仔细。<br><br>改为 We chose with great ___ 呢？<br>变式　介词后由 great 修饰名词，填 care。",
    0,
    6,
    0,
    7
  ],
  [
    "谓语与时间线 · 换个条件",
    "改错 The boxes near the door was delivered yesterday. 说明两处判断依据。<br>原题　改为 The boxes near the door were delivered yesterday.<br><br>若主语改为 One of the boxes？<br>变式　中心词是 One，谓语用 was delivered。",
    1,
    6,
    1,
    7
  ],
  [
    "从句与非谓语 · 换个条件",
    "合并两句 I met a student. She volunteers at the museum. 再给出省去关系词的简写。<br>原题　完整句为 I met a student who volunteers at the museum. 简写用 a student volunteering at the museum。<br><br>能只删 who 吗？<br>变式　不能。它作从句主语，简写还要把 volunteers 改为 volunteering。",
    2,
    6,
    2,
    7
  ],
  [
    "段落阅读与推断 · 换个条件",
    "The café added six tables in May. Yet students still waited outside at noon. 能否断定扩容毫无作用？<br>原题　不能。只可断定扩容后中午仍有排队现象。<br><br>若补充 Average waits fell from 20 to 8 minutes 呢？<br>变式　平均等待缩短 12 分钟，仍需等位与有所改善可以同时成立。",
    3,
    6,
    3,
    7
  ],
  [
    "听力线索与完形衔接 · 换个条件",
    "读模拟听力 Let&#x27;s meet at nine. Actually, the lab opens at ten. How about ten fifteen? Fine. 推出会面时间和改约原因。<br>原题　双方接受十点十五分见面，因为实验室十点才开门。<br><br>若最后回答改为 Sorry, I can&#x27;t 呢？<br>变式　十点十五分尚未得到双方同意。",
    4,
    6,
    4,
    7
  ],
  [
    "翻译与应用写作 · 换个条件",
    "用两句英文向老师请假，说明周五因看牙缺课并索要讲义。<br>原题　I will miss class on Friday because I have a dental appointment. Could you please send me the handout?<br><br>若改为请同学分享笔记？<br>变式　Could you please share your notes with me?",
    5,
    6,
    5,
    7
  ]
];
const checks=[
  "词形与搭配　区分能力与意愿。",
  "谓语与时间线　for 接时长，since 接起点。",
  "从句与非谓语　先试译成“为了”。",
  "段落阅读与推断　先看标点后的补充信息。",
  "听力线索与完形衔接　先画出原因到结果的箭头。",
  "翻译与应用写作　mind 后接 doing。"
];
const flashUnits=[
  6,
  6,
  6,
  6,
  6,
  6
];
const files=[
  "index.html",
  "chapter2.html",
  "chapter3.html",
  "chapter4.html",
  "chapter5.html",
  "chapter6.html"
];
const units=[
  "全课考点速查",
  "原题与变式",
  "通知改写 · 综合题",
  "阅读与计算 · 综合题",
  "活动邀约 · 综合题",
  "交卷前检查",
  "全课自测"
];
