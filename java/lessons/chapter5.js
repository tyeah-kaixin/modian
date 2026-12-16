const chapter=5;
const topics=[
  {
    "p": 6,
    "name": "泛型与装箱",
    "title": "整数集合为什么写 Integer？",
    "intro": "泛型类型参数要用引用类型。int 可以自动装箱为 Integer，取出后也可自动拆箱。",
    "formula": "List&lt;Integer&gt; a = new ArrayList&lt;&gt;();",
    "ask": "Integer 自动转成 int 叫什么？",
    "clue": "List&lt;Integer&gt; a = new ArrayList&lt;&gt;();",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "要保存整数，合法的泛型类型是哪项？",
    "solution": "Integer 是 int 对应的包装类。本题选「List&lt;Integer&gt;」。",
    "trap": "Integer 是 int 对应的包装类。",
    "gate": {
      "choices": [
        "List&lt;int&gt;",
        "List&lt;Integer&gt;",
        "List&lt;boolean&gt;",
        "List&lt;3&gt;"
      ],
      "correct": 1,
      "hints": [
        "Integer 是 int 对应的包装类。",
        "",
        "Integer 是 int 对应的包装类。",
        "Integer 是 int 对应的包装类。"
      ]
    },
    "test": [
      "Integer 自动转成 int 叫什么？",
      [
        "拆箱",
        "重写",
        "装箱"
      ],
      0,
      "选「拆箱」。泛型类型参数要用引用类型。int 可以自动装箱为 Integer，取出后也可自动拆箱。 List&lt;Integer&gt; a = new ArrayList&lt;&gt;();",
      0
    ]
  },
  {
    "p": 6,
    "name": "列表操作",
    "title": "按位置插入会覆盖原值吗？",
    "intro": "List 保留顺序，允许重复。add(i,x) 在下标 i 插入，原有元素后移。set(i,x) 替换原值。",
    "formula": "get(i) 取元素，size() 取个数",
    "ask": "含 3 项的列表执行 set(1,x) 后有几项？",
    "clue": "get(i) 取元素，size() 取个数",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "列表 [A,B] 调用 add(1,C) 后为何？",
    "solution": "原下标 1 的 B 后移。本题选「[A,C,B]」。",
    "trap": "原下标 1 的 B 后移。",
    "gate": {
      "choices": [
        "[A,B,C]",
        "[C,A,B]",
        "[A,C]",
        "[A,C,B]"
      ],
      "correct": 3,
      "hints": [
        "原下标 1 的 B 后移。",
        "原下标 1 的 B 后移。",
        "原下标 1 的 B 后移。",
        ""
      ]
    },
    "test": [
      "含 3 项的列表执行 set(1,x) 后有几项？",
      [
        "4",
        "2",
        "3"
      ],
      2,
      "选「3」。List 保留顺序，允许重复。add(i,x) 在下标 i 插入，原有元素后移。set(i,x) 替换原值。 get(i) 取元素，size() 取个数",
      1
    ]
  },
  {
    "p": 6,
    "name": "整数列表删除",
    "title": "remove 的参数指值还是位置？",
    "intro": "List&lt;Integer&gt; 的 remove(int) 按下标删除。传 Integer 对象时调用 remove(Object)，删除首个相等值。",
    "formula": "a.remove(Integer.valueOf(2)) 按值删 2",
    "ask": "[2,5,2] 按值删除一次 2 后为何？",
    "clue": "a.remove(Integer.valueOf(2)) 按值删 2",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "整数列表 [2,5,7] 调用 remove(2) 删除谁？",
    "solution": "整数常量 2 被当作下标。本题选「7」。",
    "trap": "整数常量 2 被当作下标。",
    "gate": {
      "choices": [
        "全部",
        "2",
        "7",
        "5"
      ],
      "correct": 2,
      "hints": [
        "整数常量 2 被当作下标。",
        "整数常量 2 被当作下标。",
        "",
        "整数常量 2 被当作下标。"
      ]
    },
    "test": [
      "[2,5,2] 按值删除一次 2 后为何？",
      [
        "[2,5]",
        "[5,2]",
        "[5]"
      ],
      1,
      "选「[5,2]」。List&lt;Integer&gt; 的 remove(int) 按下标删除。传 Integer 对象时调用 remove(Object)，删除首个相等值。 a.remove(Integer.valueOf(2)) 按值删 2",
      2
    ]
  },
  {
    "p": 6,
    "name": "集合去重",
    "title": "重复添加元素会发生什么？",
    "intro": "Set 不保存重复元素。HashSet 对字符串按内容判重，不保证遍历顺序。",
    "formula": "重复 add 返回 false",
    "ask": "HashSet 保证插入顺序吗？",
    "clue": "重复 add 返回 false",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "空 HashSet 依次加入 A、B、A，大小为几？",
    "solution": "第二次加入 A 不会新增元素。本题选「2」。",
    "trap": "第二次加入 A 不会新增元素。",
    "gate": {
      "choices": [
        "1",
        "3",
        "2",
        "0"
      ],
      "correct": 2,
      "hints": [
        "第二次加入 A 不会新增元素。",
        "第二次加入 A 不会新增元素。",
        "",
        "第二次加入 A 不会新增元素。"
      ]
    },
    "test": [
      "HashSet 保证插入顺序吗？",
      [
        "不保证",
        "自动升序",
        "保证"
      ],
      0,
      "选「不保证」。Set 不保存重复元素。HashSet 对字符串按内容判重，不保证遍历顺序。 重复 add 返回 false",
      3
    ]
  },
  {
    "p": 6,
    "name": "映射更新",
    "title": "同一个键 put 两次会怎样？",
    "intro": "Map 按键保存值。put 遇到已有键会替换旧值并返回旧值。getOrDefault 在键不存在时提供默认值。",
    "formula": "m.put(k, m.getOrDefault(k,0)+1);",
    "ask": "先想一想，空映射对同一键先存 3 再存 8，第二次 put 返回几？",
    "clue": "返回被替换的旧值。答案为「3」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "空映射对同一键先存 3 再存 8，第二次 put 返回几？",
    "solution": "返回被替换的旧值。本题选「3」。",
    "trap": "HashMap 的遍历顺序没有保证，评分看键值对应关系。",
    "gate": {
      "choices": [
        "3",
        "11",
        "8",
        "0"
      ],
      "correct": 0,
      "hints": [
        "",
        "返回被替换的旧值。",
        "返回被替换的旧值。",
        "返回被替换的旧值。"
      ]
    },
    "test": [
      "同一键连续写入三次后映射有几个键？",
      [
        "0",
        "1",
        "3"
      ],
      1,
      "选「1」。Map 按键保存值。put 遇到已有键会替换旧值并返回旧值。getOrDefault 在键不存在时提供默认值。 m.put(k, m.getOrDefault(k,0)+1);",
      4
    ],
    "guide": {
      "problem": "已导入 java.util 中的集合类。统计字符串 &quot;ABACA&quot; 各字符出现次数，用 Map 写出核心代码和结果。",
      "steps": [
        "创建键为 Character、值为 Integer 的映射。",
        "遍历字符数组，首次遇到字符从 0 开始加 1。",
        "A 出现三次，B、C 各一次。"
      ],
      "paper": "Map&lt;Character,Integer&gt; m = new HashMap&lt;&gt;();\nfor(char c : &quot;ABACA&quot;.toCharArray()){\n    m.put(c, m.getOrDefault(c,0)+1);\n}\nA 为 3，B 为 1，C 为 1。",
      "trap": "HashMap 的遍历顺序没有保证，评分看键值对应关系。",
      "bonus": [
        "改为 &quot;AABBA&quot; 时，m.size() 和 m.get(&#x27;B&#x27;) 分别为几？",
        "出现两种字符，B 出现两次。",
        "依次为 2 和 2。"
      ]
    }
  },
  {
    "p": 6,
    "name": "迭代器",
    "title": "遍历时怎样移除当前元素？",
    "intro": "Iterator 用 hasNext 检查后续元素，用 next 取出一项。对支持删除的迭代器，用 remove 移除刚返回的元素。",
    "formula": "每次 next 后至多 remove 一次",
    "ask": "ArrayList 的迭代器尚未 next 就调用 remove 会怎样？",
    "clue": "每次 next 后至多 remove 一次",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "哪个方法只检查还有没有下一项？",
    "solution": "判断是否还能继续遍历。本题选「hasNext()」。",
    "trap": "判断是否还能继续遍历。",
    "gate": {
      "choices": [
        "next()",
        "remove()",
        "hasNext()",
        "get()"
      ],
      "correct": 2,
      "hints": [
        "判断是否还能继续遍历。",
        "判断是否还能继续遍历。",
        "",
        "判断是否还能继续遍历。"
      ]
    },
    "test": [
      "ArrayList 的迭代器尚未 next 就调用 remove 会怎样？",
      [
        "非法状态异常",
        "返回空值",
        "删除首项"
      ],
      0,
      "选「非法状态异常」。Iterator 用 hasNext 检查后续元素，用 next 取出一项。对支持删除的迭代器，用 remove 移除刚返回的元素。 每次 next 后至多 remove 一次",
      5
    ]
  }
];
