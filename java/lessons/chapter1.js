const chapter=1;
const topics=[
  {
    "p": 1,
    "name": "编译与运行",
    "title": "源文件如何变成可执行的程序？",
    "intro": "以 Java 17 的普通类为例，javac 将源码编译为字节码。java 命令启动虚拟机，从指定类的 main 方法开始执行。",
    "formula": "javac Main.java 后运行 java Main",
    "ask": "经典 main 入口的返回类型是什么？",
    "clue": "javac Main.java 后运行 java Main",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "javac 通常生成哪种文件？",
    "solution": "编译结果包含字节码。本题选「.class」。",
    "trap": "编译结果包含字节码。",
    "gate": {
      "choices": [
        ".java",
        ".class",
        ".jar",
        ".txt"
      ],
      "correct": 1,
      "hints": [
        "编译结果包含字节码。",
        "",
        "编译结果包含字节码。",
        "编译结果包含字节码。"
      ]
    },
    "test": [
      "经典 main 入口的返回类型是什么？",
      [
        "void",
        "String",
        "int"
      ],
      0,
      "选「void」。以 Java 17 的普通类为例，javac 将源码编译为字节码。java 命令启动虚拟机，从指定类的 main 方法开始执行。 javac Main.java 后运行 java Main",
      0
    ]
  },
  {
    "p": 1,
    "name": "基本类型",
    "title": "带引号的字符都一样吗？",
    "intro": "int 保存整数，double 保存双精度浮点数，boolean 表示真假。单引号包一个 char，双引号构造字符串字面量。",
    "formula": "char c = &#x27;A&#x27; 与 String s = &quot;A&quot;",
    "ask": "&#x27;7&#x27; 的类型是什么？",
    "clue": "char c = &#x27;A&#x27; 与 String s = &quot;A&quot;",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "字面量 3.0 的默认类型是什么？",
    "solution": "未带 f 后缀的小数字面量默认是双精度。本题选「double」。",
    "trap": "未带 f 后缀的小数字面量默认是双精度。",
    "gate": {
      "choices": [
        "float",
        "double",
        "long",
        "int"
      ],
      "correct": 1,
      "hints": [
        "未带 f 后缀的小数字面量默认是双精度。",
        "",
        "未带 f 后缀的小数字面量默认是双精度。",
        "未带 f 后缀的小数字面量默认是双精度。"
      ]
    },
    "test": [
      "&#x27;7&#x27; 的类型是什么？",
      [
        "String",
        "char",
        "int"
      ],
      1,
      "选「char」。int 保存整数，double 保存双精度浮点数，boolean 表示真假。单引号包一个 char，双引号构造字符串字面量。 char c = &#x27;A&#x27; 与 String s = &quot;A&quot;",
      1
    ]
  },
  {
    "p": 1,
    "name": "整数除法",
    "title": "为什么存成 double 仍然没有小数？",
    "intro": "两个 int 相除先向零截断，再把结果赋给变量。要保留小数，除法前先将一个操作数转为 double。",
    "formula": "double avg = (double) sum / n，n 非零",
    "ask": "表达式 -7/2 的结果是几？",
    "clue": "double avg = (double) sum / n，n 非零",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "double x=7/2 后 x 是多少？",
    "solution": "赋值在除法完成后进行。本题选「3.0」。",
    "trap": "赋值在除法完成后进行。",
    "gate": {
      "choices": [
        "2.0",
        "3.5",
        "3.0",
        "4.0"
      ],
      "correct": 2,
      "hints": [
        "赋值在除法完成后进行。",
        "赋值在除法完成后进行。",
        "",
        "赋值在除法完成后进行。"
      ]
    },
    "test": [
      "表达式 -7/2 的结果是几？",
      [
        "-3",
        "-3.5",
        "-4"
      ],
      0,
      "选「-3」。两个 int 相除先向零截断，再把结果赋给变量。要保留小数，除法前先将一个操作数转为 double。 double avg = (double) sum / n，n 非零",
      2
    ]
  },
  {
    "p": 1,
    "name": "前后自增",
    "title": "表达式取到的是新值还是旧值？",
    "intro": "后置 i++ 的表达式值是原值，前置 ++i 的表达式值是新值。两者都会让 i 加一。",
    "formula": "后置先取值，前置先加一",
    "ask": "int i=4，执行 int j=++i 后 j 为几？",
    "clue": "后置先取值，前置先加一",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "int i=4，执行 int j=i++ 后 j 为几？",
    "solution": "赋给 j 的是表达式的值。本题选「4」。",
    "trap": "赋给 j 的是表达式的值。",
    "gate": {
      "choices": [
        "4",
        "0",
        "5",
        "3"
      ],
      "correct": 0,
      "hints": [
        "",
        "赋给 j 的是表达式的值。",
        "赋给 j 的是表达式的值。",
        "赋给 j 的是表达式的值。"
      ]
    },
    "test": [
      "int i=4，执行 int j=++i 后 j 为几？",
      [
        "5",
        "4",
        "6"
      ],
      0,
      "选「5」。后置 i++ 的表达式值是原值，前置 ++i 的表达式值是新值。两者都会让 i 加一。 后置先取值，前置先加一",
      3
    ]
  },
  {
    "p": 1,
    "name": "条件和短路",
    "title": "什么时候跳过右侧条件？",
    "intro": "if 的条件需要布尔值。条件与 &amp;&amp; 在左侧为 false 时直接返回 false，跳过右侧求值。",
    "formula": "n != 0 &amp;&amp; 12/n &gt; 2",
    "ask": "int x=1，计算 false &amp;&amp; ++x&gt;0 后 x 是几？",
    "clue": "n != 0 &amp;&amp; 12/n &gt; 2",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "n 为 0 时，n != 0 &amp;&amp; 12/n &gt; 2 的结果是？",
    "solution": "第一个比较已经失败。本题选「false」。",
    "trap": "第一个比较已经失败。",
    "gate": {
      "choices": [
        "false",
        "true",
        "0",
        "除零异常"
      ],
      "correct": 0,
      "hints": [
        "",
        "第一个比较已经失败。",
        "第一个比较已经失败。",
        "第一个比较已经失败。"
      ]
    },
    "test": [
      "int x=1，计算 false &amp;&amp; ++x&gt;0 后 x 是几？",
      [
        "1",
        "2",
        "0"
      ],
      0,
      "选「1」。if 的条件需要布尔值。条件与 &amp;&amp; 在左侧为 false 时直接返回 false，跳过右侧求值。 n != 0 &amp;&amp; 12/n &gt; 2",
      4
    ]
  },
  {
    "p": 1,
    "name": "循环控制",
    "title": "continue 后还会执行更新吗？",
    "intro": "普通 for 依次做初始化、条件检查、循环体、更新。continue 转去本轮更新，break 则退出本层循环。",
    "formula": "for (int i=0; i&lt;n; i++) 从 0 走到 n−1",
    "ask": "先想一想，i 从 0 开始，每轮加 1，条件 i&lt;4，正常循环几次？",
    "clue": "进入循环时 i 为 0、1、2、3。答案为「4」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "i 从 0 开始，每轮加 1，条件 i&lt;4，正常循环几次？",
    "solution": "进入循环时 i 为 0、1、2、3。本题选「4」。",
    "trap": "continue 不会跳过 for 的更新表达式。",
    "gate": {
      "choices": [
        "4",
        "0",
        "5",
        "3"
      ],
      "correct": 0,
      "hints": [
        "",
        "进入循环时 i 为 0、1、2、3。",
        "进入循环时 i 为 0、1、2、3。",
        "进入循环时 i 为 0、1、2、3。"
      ]
    },
    "test": [
      "普通 for 遇到本层 continue 后先到哪里？",
      [
        "初始化部分",
        "循环之后",
        "更新部分"
      ],
      2,
      "选「更新部分」。普通 for 依次做初始化、条件检查、循环体、更新。continue 转去本轮更新，break 则退出本层循环。 for (int i=0; i&lt;n; i++) 从 0 走到 n−1",
      5
    ],
    "guide": {
      "problem": "分析 int s=0; for(int i=1;i&lt;=5;i++){ if(i==3) continue; s+=i; }。列出每轮结束后的 s 和最终值。",
      "steps": [
        "初始 s=0，i 依次取 1 到 5。",
        "前两轮加 1、2 得 1、3。第三轮跳过累加，s 仍为 3。",
        "更新 i 后再加 4 和 5，得到 7、12。"
      ],
      "paper": "五轮 s 依次为 1、3、3、7、12，最终为 12。",
      "trap": "continue 不会跳过 for 的更新表达式。",
      "bonus": [
        "若仅将 continue 换成 break，循环结束后 s 为几？",
        "i 为 3 时退出，4、5 不再参与。",
        "s=3。"
      ]
    }
  }
];
