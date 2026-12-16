const chapter=4;
const topics=[
  {
    "p": 4,
    "name": "首符集合",
    "title": "首符集合怎么用？",
    "intro": "FIRST列出可能开头的终结符，能推出空串时加ε。",
    "formula": "递归不一定能推出空。",
    "ask": "题干　A→a或ε，FIRST(A)为？",
    "clue": "递归不一定能推出空。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "A→a或ε，FIRST(A)为？",
    "solution": "{a,ε}。 FIRST列出可能开头的终结符，能推出空串时加ε。",
    "trap": "递归不一定能推出空。",
    "gate": {
      "choices": [
        "{a}",
        "{ε}",
        "{a,ε}"
      ],
      "correct": 2,
      "hints": [
        "留意「首符集合」：递归不一定能推出空。",
        "留意「首符集合」：递归不一定能推出空。",
        ""
      ]
    },
    "test": [
      "B→bB或c，FIRST(B)为？",
      [
        "{b,ε}",
        "{c}",
        "{b,c}"
      ],
      2,
      "{b,c}。 FIRST列出可能开头的终结符，能推出空串时加ε。 递归不一定能推出空。",
      0
    ],
    "singleStem": true
  },
  {
    "p": 4,
    "name": "串的首符",
    "title": "串的首符怎么用？",
    "intro": "从左向右看，当前符号能取空才继续。",
    "formula": "全串可空才保留ε。",
    "ask": "题干　A→a或ε，FIRST(Ab)？",
    "clue": "全串可空才保留ε。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "A→a或ε，FIRST(Ab)？",
    "solution": "{a,b}。 从左向右看，当前符号能取空才继续。",
    "trap": "全串可空才保留ε。",
    "gate": {
      "choices": [
        "{a,ε}",
        "{b}",
        "{a,b}"
      ],
      "correct": 2,
      "hints": [
        "留意「串的首符」：全串可空才保留ε。",
        "留意「串的首符」：全串可空才保留ε。",
        ""
      ]
    },
    "test": [
      "A→a，B→b或ε，FIRST(AB)？",
      [
        "{a,ε}",
        "{a,b}",
        "{a}"
      ],
      2,
      "{a}。 从左向右看，当前符号能取空才继续。 全串可空才保留ε。",
      1
    ],
    "singleStem": true
  },
  {
    "p": 4,
    "name": "后继集合",
    "title": "后继集合怎么用？",
    "intro": "FOLLOW记录紧跟在非终结符后的终结符或结束标记$。",
    "formula": "FOLLOW不含ε。",
    "ask": "题干　仅S→aA，A→b，开始符为S，FOLLOW(A)？",
    "clue": "FOLLOW不含ε。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "仅S→aA，A→b，开始符为S，FOLLOW(A)？",
    "solution": "{$}。 FOLLOW记录紧跟在非终结符后的终结符或结束标记$。",
    "trap": "FOLLOW不含ε。",
    "gate": {
      "choices": [
        "{$}",
        "{a}",
        "{b}"
      ],
      "correct": 0,
      "hints": [
        "",
        "留意「后继集合」：FOLLOW不含ε。",
        "留意「后继集合」：FOLLOW不含ε。"
      ]
    },
    "test": [
      "仅S→Ac，A→a，FOLLOW(A)？",
      [
        "{a}",
        "{c}",
        "{ε}"
      ],
      1,
      "{c}。 FOLLOW记录紧跟在非终结符后的终结符或结束标记$。 FOLLOW不含ε。",
      2
    ],
    "singleStem": true
  },
  {
    "p": 4,
    "name": "选择集合",
    "title": "选择集合怎么用？",
    "intro": "右部可空时，把左部FOLLOW也纳入选择集合。",
    "formula": "先看右部能否为空。",
    "ask": "题干　FOLLOW(A)={x,y}，A→ε的选择集合？",
    "clue": "先看右部能否为空。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "FOLLOW(A)={x,y}，A→ε的选择集合？",
    "solution": "{x,y}。 右部可空时，把左部FOLLOW也纳入选择集合。",
    "trap": "先看右部能否为空。",
    "gate": {
      "choices": [
        "{x,y}",
        "{ε}",
        "空集"
      ],
      "correct": 0,
      "hints": [
        "",
        "留意「选择集合」：先看右部能否为空。",
        "留意「选择集合」：先看右部能否为空。"
      ]
    },
    "test": [
      "A→bC的选择集合？",
      [
        "FIRST(C)",
        "{b}",
        "{b,ε}"
      ],
      1,
      "{b}。 右部可空时，把左部FOLLOW也纳入选择集合。 先看右部能否为空。",
      3
    ],
    "singleStem": true
  },
  {
    "p": 4,
    "name": "表项冲突",
    "title": "表项冲突怎么用？",
    "intro": "同一非终结符的候选式选择集合重叠会争用同一格。",
    "formula": "提取公共前缀后还需查空式。",
    "ask": "题干　A→ax或ay在哪列冲突？",
    "clue": "提取公共前缀后还需查空式。",
    "types": [
      "情境辨析",
      "单选"
    ],
    "kind": "情境辨析",
    "practice": "A→ax或ay在哪列冲突？",
    "solution": "a。 同一非终结符的候选式选择集合重叠会争用同一格。",
    "trap": "提取公共前缀后还需查空式。",
    "gate": {
      "choices": [
        "x",
        "y",
        "a"
      ],
      "correct": 2,
      "hints": [
        "留意「表项冲突」：提取公共前缀后还需查空式。",
        "留意「表项冲突」：提取公共前缀后还需查空式。",
        ""
      ]
    },
    "test": [
      "A→a或ε，FOLLOW(A)={a}，能用LL(1)吗？",
      [
        "能，优先空式",
        "能，优先a",
        "不能"
      ],
      2,
      "不能。 同一非终结符的候选式选择集合重叠会争用同一格。 提取公共前缀后还需查空式。",
      4
    ],
    "singleStem": true
  },
  {
    "p": 4,
    "name": "栈操作",
    "title": "LL预测分析 · 分步带练",
    "intro": "展开时右部从右往左压栈，使首符先处理。",
    "formula": "匹配终结符才读入。",
    "ask": "同类小题　栈顶S按S→abc展开后顶端为？　答案：a",
    "clue": "aA首符为a，A后紧跟b，故FOLLOW(A)={b}。",
    "types": [
      "大题带练"
    ],
    "kind": "情境辨析",
    "practice": "栈顶S按S→abc展开后顶端为？",
    "solution": "a。 展开时右部从右往左压栈，使首符先处理。",
    "trap": "匹配终结符才读入。",
    "gate": {
      "choices": [
        "a",
        "c",
        "S"
      ],
      "correct": 0,
      "hints": [
        "",
        "留意「栈操作」：匹配终结符才读入。",
        "留意「栈操作」：匹配终结符才读入。"
      ]
    },
    "test": [
      "栈顶A用空式后输入指针如何？",
      [
        "退一位",
        "不动",
        "前移一位"
      ],
      1,
      "不动。 展开时右部从右往左压栈，使首符先处理。 匹配终结符才读入。",
      5
    ],
    "singleStem": true,
    "guide": {
      "problem": "文法S→Ab，A→aA或ε。求A行的预测表并分析aab。",
      "steps": [
        "aA首符为a，A后紧跟b，故FOLLOW(A)={b}。",
        "A行在a列填A→aA，在b列填A→ε。",
        "连续匹配两个a，再让A取空，匹配b后输入结束，接受。"
      ],
      "paper": "aA首符为a，A后紧跟b，故FOLLOW(A)={b}。A行在a列填A→aA，在b列填A→ε。连续匹配两个a，再让A取空，匹配b后输入结束，接受。",
      "trap": "匹配终结符才读入。",
      "bonus": [
        "输入aa能接受吗？",
        "不能，读完a后仍需b。"
      ]
    }
  }
];
const labSlot=5;
