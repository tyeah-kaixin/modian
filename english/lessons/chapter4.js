const chapter=4;
const topics=[
  {
    "p": 0,
    "name": "主旨概括",
    "title": "主旨概括怎么用？",
    "intro": "找能覆盖各句共同内容的选项。",
    "formula": "只概括一句常会过窄。",
    "ask": "题干　Bikes save space. They also cut noise. 主题是？",
    "clue": "只概括一句常会过窄。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "Bikes save space. They also cut noise. 主题是？",
    "solution": "自行车的好处。 找能覆盖各句共同内容的选项。",
    "trap": "只概括一句常会过窄。",
    "gate": {
      "choices": [
        "道路宽度",
        "自行车的好处",
        "修车成本"
      ],
      "correct": 1,
      "hints": [
        "留意「主旨概括」：只概括一句常会过窄。",
        "",
        "留意「主旨概括」：只概括一句常会过窄。"
      ]
    },
    "test": [
      "Tea needs water. It also needs light. 主题是？",
      [
        "茶叶价格",
        "光的来源",
        "茶树生长条件"
      ],
      2,
      "茶树生长条件。 找能覆盖各句共同内容的选项。 只概括一句常会过窄。",
      0
    ],
    "singleStem": true
  },
  {
    "p": 1,
    "name": "细节定位",
    "title": "细节定位怎么用？",
    "intro": "圈定时间、对象及其对应数字。",
    "formula": "先核对问的是谁。",
    "ask": "题干　On Friday 12 came. On Sunday 19 came. 周五几人？",
    "clue": "先核对问的是谁。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "On Friday 12 came. On Sunday 19 came. 周五几人？",
    "solution": "12。 圈定时间、对象及其对应数字。",
    "trap": "先核对问的是谁。",
    "gate": {
      "choices": [
        "12",
        "19",
        "31"
      ],
      "correct": 0,
      "hints": [
        "",
        "留意「细节定位」：先核对问的是谁。",
        "留意「细节定位」：先核对问的是谁。"
      ]
    },
    "test": [
      "Adults pay $8. Children pay half. 一名儿童付多少？",
      [
        "16美元",
        "4美元",
        "8美元"
      ],
      1,
      "4美元。 圈定时间、对象及其对应数字。 先核对问的是谁。",
      1
    ],
    "singleStem": true
  },
  {
    "p": 0,
    "name": "代词指代",
    "title": "代词指代怎么用？",
    "intro": "代词要与所指对象在单复数和语义上相容。",
    "formula": "把候选词放回原句。",
    "ask": "题干　Mia picked two pears and washed them. them 指？",
    "clue": "把候选词放回原句。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "Mia picked two pears and washed them. them 指？",
    "solution": "梨。 代词要与所指对象在单复数和语义上相容。",
    "trap": "把候选词放回原句。",
    "gate": {
      "choices": [
        "清水",
        "米娅",
        "梨"
      ],
      "correct": 2,
      "hints": [
        "留意「代词指代」：把候选词放回原句。",
        "留意「代词指代」：把候选词放回原句。",
        ""
      ]
    },
    "test": [
      "The printer lost its cover. its 指？",
      [
        "使用者的",
        "盖子的",
        "打印机的"
      ],
      2,
      "打印机的。 代词要与所指对象在单复数和语义上相容。 把候选词放回原句。",
      2
    ],
    "singleStem": true
  },
  {
    "p": 0,
    "name": "语境猜词",
    "title": "语境猜词怎么用？",
    "intro": "解释、举例或反义关系能提示词义。",
    "formula": "先看标点后的补充信息。",
    "ask": "题干　The path was narrow, only a foot wide. narrow 指？",
    "clue": "先看标点后的补充信息。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "The path was narrow, only a foot wide. narrow 指？",
    "solution": "狭窄的。 解释、举例或反义关系能提示词义。",
    "trap": "先看标点后的补充信息。",
    "gate": {
      "choices": [
        "陡峭的",
        "平坦的",
        "狭窄的"
      ],
      "correct": 2,
      "hints": [
        "留意「语境猜词」：先看标点后的补充信息。",
        "留意「语境猜词」：先看标点后的补充信息。",
        ""
      ]
    },
    "test": [
      "Unlike his noisy brother, Max is quiet. quiet 指？",
      [
        "安静的",
        "吵闹的",
        "好动的"
      ],
      0,
      "安静的。 解释、举例或反义关系能提示词义。 先看标点后的补充信息。",
      3
    ],
    "singleStem": true
  },
  {
    "p": 0,
    "name": "态度识别",
    "title": "态度识别怎么用？",
    "intro": "评价词和保留语气共同表示态度。",
    "formula": "注意转折前后两面。",
    "ask": "题干　Promising, but more tests are needed. 态度是？",
    "clue": "注意转折前后两面。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "Promising, but more tests are needed. 态度是？",
    "solution": "谨慎看好。 评价词和保留语气共同表示态度。",
    "trap": "注意转折前后两面。",
    "gate": {
      "choices": [
        "无条件认可",
        "谨慎看好",
        "彻底否定"
      ],
      "correct": 1,
      "hints": [
        "留意「态度识别」：注意转折前后两面。",
        "",
        "留意「态度识别」：注意转折前后两面。"
      ]
    },
    "test": [
      "A costly mistake with no benefit. 态度是？",
      [
        "赞同",
        "犹豫",
        "批评"
      ],
      2,
      "批评。 评价词和保留语气共同表示态度。 注意转折前后两面。",
      4
    ],
    "singleStem": true
  },
  {
    "p": 0,
    "name": "推断边界",
    "title": "段落阅读与推断 · 分步带练",
    "intro": "只能推出文本支持的结论。",
    "formula": "区分必要条件与充分条件。",
    "ask": "同类小题　Some seats were empty. 能确定什么？　答案：有空位",
    "clue": "首句交代新增六桌。",
    "types": [
      "大题带练"
    ],
    "kind": "情境辨析",
    "practice": "Some seats were empty. 能确定什么？",
    "solution": "有空位。 只能推出文本支持的结论。",
    "trap": "区分必要条件与充分条件。",
    "gate": {
      "choices": [
        "全场无人",
        "过半空置",
        "有空位"
      ],
      "correct": 2,
      "hints": [
        "留意「推断边界」：区分必要条件与充分条件。",
        "留意「推断边界」：区分必要条件与充分条件。",
        ""
      ]
    },
    "test": [
      "Only members may enter. Jo 获准进入，可推知？",
      [
        "Jo 是会员",
        "所有会员均到场",
        "Jo 是首位入场者"
      ],
      0,
      "Jo 是会员。 只能推出文本支持的结论。 区分必要条件与充分条件。",
      5
    ],
    "singleStem": true,
    "guide": {
      "problem": "The café added six tables in May. Yet students still waited outside at noon. 能否断定扩容毫无作用？",
      "steps": [
        "首句交代新增六桌。",
        "yet 后只说中午仍需等位，未给前后等待时长。",
        "不能。只可断定扩容后中午仍有排队现象。"
      ],
      "paper": "首句交代新增六桌。yet 后只说中午仍需等位，未给前后等待时长。不能。只可断定扩容后中午仍有排队现象。",
      "trap": "区分必要条件与充分条件。",
      "bonus": [
        "若补充 Average waits fell from 20 to 8 minutes 呢？",
        "平均等待缩短 12 分钟，仍需等位与有所改善可以同时成立。"
      ]
    }
  }
];
const labSlot=5;
