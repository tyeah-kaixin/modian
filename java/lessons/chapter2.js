const chapter=2;
const topics=[
  {
    "p": 2,
    "name": "数组边界",
    "title": "长度和最后一个下标差多少？",
    "intro": "数组创建后长度固定。长度为 n 的非空数组下标从 0 到 n−1，读取长度用字段 length。",
    "formula": "int[] a = new int[4];",
    "ask": "新建 int[3] 数组的首项默认值是多少？",
    "clue": "int[] a = new int[4];",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "new int[4] 的最大合法下标为几？",
    "solution": "第一个元素的下标是零。本题选「3」。",
    "trap": "第一个元素的下标是零。",
    "gate": {
      "choices": [
        "2",
        "5",
        "3",
        "4"
      ],
      "correct": 2,
      "hints": [
        "第一个元素的下标是零。",
        "第一个元素的下标是零。",
        "",
        "第一个元素的下标是零。"
      ]
    },
    "test": [
      "新建 int[3] 数组的首项默认值是多少？",
      [
        "0",
        "1",
        "null"
      ],
      0,
      "选「0」。数组创建后长度固定。长度为 n 的非空数组下标从 0 到 n−1，读取长度用字段 length。 int[] a = new int[4];",
      0
    ]
  },
  {
    "p": 2,
    "name": "遍历与最值",
    "title": "全是负数时最大值怎么求？",
    "intro": "非空数组先取首元素作为当前最大值，再与其余元素逐个比较。增强 for 可直接读取每个值。",
    "formula": "for (int x : a) if (x&gt;max) max=x;",
    "ask": "先想一想，数组 {-7,-2,-5} 的最大值是几？",
    "clue": "用 0 初始化会错误保留一个不存在的值。答案为「-2」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "数组 {-7,-2,-5} 的最大值是几？",
    "solution": "用 0 初始化会错误保留一个不存在的值。本题选「-2」。",
    "trap": "不要假设数据中至少有一个非负数。",
    "gate": {
      "choices": [
        "0",
        "-2",
        "-7",
        "2"
      ],
      "correct": 1,
      "hints": [
        "用 0 初始化会错误保留一个不存在的值。",
        "",
        "用 0 初始化会错误保留一个不存在的值。",
        "用 0 初始化会错误保留一个不存在的值。"
      ]
    },
    "test": [
      "扫描非空数组，最大值初始取哪项最稳妥？",
      [
        "0",
        "数组长度",
        "首项"
      ],
      2,
      "选「首项」。非空数组先取首元素作为当前最大值，再与其余元素逐个比较。增强 for 可直接读取每个值。 for (int x : a) if (x&gt;max) max=x;",
      1
    ],
    "guide": {
      "problem": "已有 int[] a={-8,-3,-6,-1}，写 Java 循环，找出最大值并给出每轮当前最大值。",
      "steps": [
        "先取 a[0]，当前最大值为 -8。",
        "从下标 1 开始，-3 更大，随后 -6 不能替换 -3。",
        "下标 3 的 -1 超过 -3，完成扫描。"
      ],
      "paper": "int max = a[0];\nfor(int i=1; i&lt;a.length; i++){\n    if(a[i]&gt;max) max=a[i];\n}\n三轮为 -3、-3、-1，最大值 -1。",
      "trap": "不要假设数据中至少有一个非负数。",
      "bonus": [
        "若只把 a[0] 改为 9，三轮比较后 max 分别为几？",
        "初值已大于其余各项。",
        "依次为 9、9、9。"
      ]
    }
  },
  {
    "p": 2,
    "name": "数组引用",
    "title": "赋值是否会复制每个元素？",
    "intro": "数组变量保存引用。b=a 让两个变量指向同一个数组。对一维 int 数组使用 clone() 则复制出新数组。",
    "formula": "int[] b = a.clone();",
    "ask": "a 为 {3}，b=a.clone() 后把 b[0] 改为 8，a[0] 为几？",
    "clue": "int[] b = a.clone();",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "a 为 {4,6}，b=a，执行 b[0]=9 后 a[0] 为几？",
    "solution": "两个引用指向同一位置。本题选「9」。",
    "trap": "两个引用指向同一位置。",
    "gate": {
      "choices": [
        "9",
        "6",
        "0",
        "4"
      ],
      "correct": 0,
      "hints": [
        "",
        "两个引用指向同一位置。",
        "两个引用指向同一位置。",
        "两个引用指向同一位置。"
      ]
    },
    "test": [
      "a 为 {3}，b=a.clone() 后把 b[0] 改为 8，a[0] 为几？",
      [
        "8",
        "0",
        "3"
      ],
      2,
      "选「3」。数组变量保存引用。b=a 让两个变量指向同一个数组。对一维 int 数组使用 clone() 则复制出新数组。 int[] b = a.clone();",
      2
    ]
  },
  {
    "p": 2,
    "name": "二维数组",
    "title": "每行必须一样长吗？",
    "intro": "二维数组的元素是行数组，各行长度可以不同。先取行，再用该行的 length 限制列下标。",
    "formula": "a.length 数行，a[i].length 数第 i 行元素",
    "ask": "a={{2},{3,4}}，a[1][1] 为几？",
    "clue": "a.length 数行，a[i].length 数第 i 行元素",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "a={{1,2},{3}}，a[1].length 为几？",
    "solution": "下标 1 对应第二行。本题选「1」。",
    "trap": "下标 1 对应第二行。",
    "gate": {
      "choices": [
        "1",
        "3",
        "2",
        "0"
      ],
      "correct": 0,
      "hints": [
        "",
        "下标 1 对应第二行。",
        "下标 1 对应第二行。",
        "下标 1 对应第二行。"
      ]
    },
    "test": [
      "a={{2},{3,4}}，a[1][1] 为几？",
      [
        "2",
        "4",
        "3"
      ],
      1,
      "选「4」。二维数组的元素是行数组，各行长度可以不同。先取行，再用该行的 length 限制列下标。 a.length 数行，a[i].length 数第 i 行元素",
      3
    ]
  },
  {
    "p": 2,
    "name": "字符串比较",
    "title": "内容相同就是同一对象吗？",
    "intro": "对引用使用 == 检查是否指向同一对象。比较两个非空 String 的文本内容用 equals。",
    "formula": "s.equals(t) 比较内容",
    "ask": "&quot;A&quot;.equals(&quot;a&quot;) 为何？",
    "clue": "s.equals(t) 比较内容",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "两个分别 new String(&quot;hi&quot;) 的对象用 == 比较得什么？",
    "solution": "两次 new 创建不同对象。本题选「false」。",
    "trap": "两次 new 创建不同对象。",
    "gate": {
      "choices": [
        "false",
        "true",
        "报错",
        "0"
      ],
      "correct": 0,
      "hints": [
        "",
        "两次 new 创建不同对象。",
        "两次 new 创建不同对象。",
        "两次 new 创建不同对象。"
      ]
    },
    "test": [
      "&quot;A&quot;.equals(&quot;a&quot;) 为何？",
      [
        "false",
        "true",
        "报错"
      ],
      0,
      "选「false」。对引用使用 == 检查是否指向同一对象。比较两个非空 String 的文本内容用 equals。 s.equals(t) 比较内容",
      4
    ]
  },
  {
    "p": 2,
    "name": "字符串截取",
    "title": "截出来的字符串包含右端点吗？",
    "intro": "String 不可变，substring 返回截取结果，索引按 UTF-16 代码单元计算。length() 返回代码单元数。",
    "formula": "s.substring(i,j) 取区间 [i,j)",
    "ask": "&quot;abc&quot;.length() 等于几？",
    "clue": "s.substring(i,j) 取区间 [i,j)",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "&quot;planet&quot;.substring(1,4) 为何？",
    "solution": "取下标 1、2、3。本题选「&quot;lan&quot;」。",
    "trap": "取下标 1、2、3。",
    "gate": {
      "choices": [
        "&quot;lan&quot;",
        "&quot;lane&quot;",
        "&quot;pla&quot;",
        "&quot;ane&quot;"
      ],
      "correct": 0,
      "hints": [
        "",
        "取下标 1、2、3。",
        "取下标 1、2、3。",
        "取下标 1、2、3。"
      ]
    },
    "test": [
      "&quot;abc&quot;.length() 等于几？",
      [
        "2",
        "4",
        "3"
      ],
      2,
      "选「3」。String 不可变，substring 返回截取结果，索引按 UTF-16 代码单元计算。length() 返回代码单元数。 s.substring(i,j) 取区间 [i,j)",
      5
    ]
  }
];
