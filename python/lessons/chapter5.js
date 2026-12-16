const chapter=5;
const topics=[
  {
    "p": 4,
    "name": "定义与返回",
    "title": "打印一个值等于返回它吗？",
    "intro": "def 定义函数，调用时执行函数体。return 结束当前调用并把值交给调用者，正常执行到末尾返回 None。",
    "formula": "def twice(x): return 2*x",
    "ask": "调用 twice(4)，其定义为 def twice(x): return 2*x，结果为几？",
    "clue": "def twice(x): return 2*x",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "函数只执行 print(5) 后结束，返回什么？",
    "solution": "显示的内容不等于返回值。本题选「None」。",
    "trap": "显示的内容不等于返回值。",
    "gate": {
      "choices": [
        "0",
        "None",
        "5",
        "True"
      ],
      "correct": 1,
      "hints": [
        "显示的内容不等于返回值。",
        "",
        "显示的内容不等于返回值。",
        "显示的内容不等于返回值。"
      ]
    },
    "test": [
      "调用 twice(4)，其定义为 def twice(x): return 2*x，结果为几？",
      [
        "4",
        "8",
        "2"
      ],
      1,
      "选「8」。def 定义函数，调用时执行函数体。return 结束当前调用并把值交给调用者，正常执行到末尾返回 None。 def twice(x): return 2*x",
      0
    ]
  },
  {
    "p": 4,
    "name": "参数绑定",
    "title": "省略参数时用哪个值？",
    "intro": "位置参数按顺序绑定，关键字参数按名字绑定，未提供的可选参数使用定义时确定的默认值。",
    "formula": "def cost(n, p=3): return n*p",
    "ask": "def f(x,y=4): return x-y，f(y=2,x=6) 为几？",
    "clue": "def cost(n, p=3): return n*p",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "def f(x,y=4): return x-y，f(9) 为几？",
    "solution": "第二个参数取默认值。本题选「5」。",
    "trap": "第二个参数取默认值。",
    "gate": {
      "choices": [
        "5",
        "4",
        "13",
        "9"
      ],
      "correct": 0,
      "hints": [
        "",
        "第二个参数取默认值。",
        "第二个参数取默认值。",
        "第二个参数取默认值。"
      ]
    },
    "test": [
      "def f(x,y=4): return x-y，f(y=2,x=6) 为几？",
      [
        "-4",
        "4",
        "2"
      ],
      1,
      "选「4」。位置参数按顺序绑定，关键字参数按名字绑定，未提供的可选参数使用定义时确定的默认值。 def cost(n, p=3): return n*p",
      1
    ]
  },
  {
    "p": 4,
    "name": "局部作用域",
    "title": "函数内赋值会改外部同名变量吗？",
    "intro": "函数内普通赋值默认创建局部绑定。函数参数也是局部名字，给参数重新赋值不会改写调用者的变量。",
    "formula": "局部名字优先在函数内查找",
    "ask": "函数形参通常属于哪个作用域？",
    "clue": "局部名字优先在函数内查找",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "x=8，函数内部仅执行 x=2，调用后外部 x 为几？",
    "solution": "没有声明 global。本题选「8」。",
    "trap": "没有声明 global。",
    "gate": {
      "choices": [
        "2",
        "10",
        "0",
        "8"
      ],
      "correct": 3,
      "hints": [
        "没有声明 global。",
        "没有声明 global。",
        "没有声明 global。",
        ""
      ]
    },
    "test": [
      "函数形参通常属于哪个作用域？",
      [
        "全局",
        "内置",
        "局部"
      ],
      2,
      "选「局部」。函数内普通赋值默认创建局部绑定。函数参数也是局部名字，给参数重新赋值不会改写调用者的变量。 局部名字优先在函数内查找",
      2
    ]
  },
  {
    "p": 4,
    "name": "可变参数对象",
    "title": "传入列表后哪些修改会留下？",
    "intro": "形参起初指向传入的对象。append 修改共享列表，随后给形参重新赋值只改变局部绑定。",
    "formula": "改对象看共享，改名字看作用域",
    "ask": "形参 x 收到列表后仅执行 x=[]，外部原列表会清空吗？",
    "clue": "改对象看共享，改名字看作用域",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "a=[1]，函数对传入的 a 追加 9，之后 len(a) 为几？",
    "solution": "append 原地修改。本题选「2」。",
    "trap": "append 原地修改。",
    "gate": {
      "choices": [
        "0",
        "2",
        "9",
        "1"
      ],
      "correct": 1,
      "hints": [
        "append 原地修改。",
        "",
        "append 原地修改。",
        "append 原地修改。"
      ]
    },
    "test": [
      "形参 x 收到列表后仅执行 x=[]，外部原列表会清空吗？",
      [
        "报错",
        "会",
        "不会"
      ],
      2,
      "选「不会」。形参起初指向传入的对象。append 修改共享列表，随后给形参重新赋值只改变局部绑定。 改对象看共享，改名字看作用域",
      3
    ]
  },
  {
    "p": 4,
    "name": "递归调用",
    "title": "怎样追踪函数一层层返回？",
    "intro": "递归每次把问题缩小，直到基本情形直接给值。再逆序完成每层暂停的计算。",
    "formula": "非负整数阶乘 f(0)=1，f(n)=n*f(n-1)",
    "ask": "先想一想，按阶乘递归定义 f(4) 为几？",
    "clue": "4 乘 3 乘 2 乘 1。答案为「24」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "按阶乘递归定义 f(4) 为几？",
    "solution": "4 乘 3 乘 2 乘 1。本题选「24」。",
    "trap": "终止条件也占一次调用。",
    "gate": {
      "choices": [
        "24",
        "10",
        "16",
        "4"
      ],
      "correct": 0,
      "hints": [
        "",
        "4 乘 3 乘 2 乘 1。",
        "4 乘 3 乘 2 乘 1。",
        "4 乘 3 乘 2 乘 1。"
      ]
    },
    "test": [
      "以 0 为终止条件，从 f(2) 逐次减一共调用几次？",
      [
        "2",
        "3",
        "1"
      ],
      1,
      "选「3」。递归每次把问题缩小，直到基本情形直接给值。再逆序完成每层暂停的计算。 非负整数阶乘 f(0)=1，f(n)=n*f(n-1)",
      4
    ],
    "guide": {
      "problem": "定义 f(0)=0，正整数 n 时 f(n)=n+f(n-1)。写出递归函数并求 f(3)。",
      "steps": [
        "先处理 n 为 0 的终止条件。",
        "f(3) 展开为 3＋2＋1＋f(0)。",
        "由下往上依次返回 0、1、3、6。"
      ],
      "paper": "def f(n):\n    if n == 0: return 0\n    return n + f(n-1)\nf(3) 返回 6。",
      "trap": "终止条件也占一次调用。",
      "bonus": [
        "若仅把终止值改为 f(0)=5，f(3) 变成几？",
        "展开式最后一项由 0 改成 5。",
        "返回 11。"
      ]
    }
  },
  {
    "p": 4,
    "name": "模块导入",
    "title": "函数名前什么时候加模块名？",
    "intro": "import math 后通过模块名访问函数，from math import sqrt 则可直接调用 sqrt。",
    "formula": "import math 后用 math.sqrt(9)",
    "ask": "from math import floor 后 floor(-1.2) 为几？",
    "clue": "import math 后用 math.sqrt(9)",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "只执行 import math，怎样算 16 的平方根？",
    "solution": "函数位于 math 模块内。本题选「math.sqrt(16)」。",
    "trap": "函数位于 math 模块内。",
    "gate": {
      "choices": [
        "sqrt(16)",
        "math(16)",
        "math.sqrt(16)",
        "sqrt.math(16)"
      ],
      "correct": 2,
      "hints": [
        "函数位于 math 模块内。",
        "函数位于 math 模块内。",
        "",
        "函数位于 math 模块内。"
      ]
    },
    "test": [
      "from math import floor 后 floor(-1.2) 为几？",
      [
        "-1",
        "1",
        "-2"
      ],
      2,
      "选「-2」。import math 后通过模块名访问函数，from math import sqrt 则可直接调用 sqrt。 import math 后用 math.sqrt(9)",
      5
    ]
  }
];
