const chapter=6;
const topics=[
  {
    "p": 5,
    "name": "异常类型",
    "title": "程序因哪一步中断？",
    "intro": "整数除零引发 ZeroDivisionError，数字文本格式不合法会使 int 引发 ValueError，序列索引越界引发 IndexError。",
    "formula": "先定位出错表达式",
    "ask": "读取空列表的第 0 项触发什么？",
    "clue": "先定位出错表达式",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "int(&#x27;3.5&#x27;) 触发什么？",
    "solution": "字符串里含有小数点。本题选「ValueError」。",
    "trap": "字符串里含有小数点。",
    "gate": {
      "choices": [
        "TypeError",
        "不报错",
        "ValueError",
        "IndexError"
      ],
      "correct": 2,
      "hints": [
        "字符串里含有小数点。",
        "字符串里含有小数点。",
        "",
        "字符串里含有小数点。"
      ]
    },
    "test": [
      "读取空列表的第 0 项触发什么？",
      [
        "ValueError",
        "IndexError",
        "KeyError"
      ],
      1,
      "选「IndexError」。整数除零引发 ZeroDivisionError，数字文本格式不合法会使 int 引发 ValueError，序列索引越界引发 IndexError。 先定位出错表达式",
      0
    ]
  },
  {
    "p": 5,
    "name": "捕获异常",
    "title": "出错后下一步跳到哪里？",
    "intro": "try 中出现异常就跳过其余语句，寻找首个匹配的 except。没有匹配项就继续向外传播。",
    "formula": "except ValueError: 处理转换失败",
    "ask": "捕获 int(&#x27;x&#x27;) 应优先写哪个类型？",
    "clue": "except ValueError: 处理转换失败",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "try 首句为 1/0，紧接的同块打印会执行吗？",
    "solution": "异常打断当前代码块。本题选「不会」。",
    "trap": "异常打断当前代码块。",
    "gate": {
      "choices": [
        "不会",
        "会",
        "执行两次",
        "先打印再报错"
      ],
      "correct": 0,
      "hints": [
        "",
        "异常打断当前代码块。",
        "异常打断当前代码块。",
        "异常打断当前代码块。"
      ]
    },
    "test": [
      "捕获 int(&#x27;x&#x27;) 应优先写哪个类型？",
      [
        "KeyError",
        "IndexError",
        "ValueError"
      ],
      2,
      "选「ValueError」。try 中出现异常就跳过其余语句，寻找首个匹配的 except。没有匹配项就继续向外传播。 except ValueError: 处理转换失败",
      1
    ]
  },
  {
    "p": 5,
    "name": "清理与善后",
    "title": "else 和 finally 哪个会执行？",
    "intro": "try 正常走完才进入 else。正常完成或因异常离开时都会先执行 finally，常用它做清理。",
    "formula": "成功走 else，离开前走 finally",
    "ask": "try 正常走完，else 与 finally 谁先执行？",
    "clue": "成功走 else，离开前走 finally",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "try 抛错被 except 处理，随后执行哪个子句？",
    "solution": "发生过异常就不走 else。本题选「finally」。",
    "trap": "发生过异常就不走 else。",
    "gate": {
      "choices": [
        "else",
        "都不执行",
        "finally",
        "两者都执行"
      ],
      "correct": 2,
      "hints": [
        "发生过异常就不走 else。",
        "发生过异常就不走 else。",
        "",
        "发生过异常就不走 else。"
      ]
    },
    "test": [
      "try 正常走完，else 与 finally 谁先执行？",
      [
        "else",
        "随机",
        "finally"
      ],
      0,
      "选「else」。try 正常走完才进入 else。正常完成或因异常离开时都会先执行 finally，常用它做清理。 成功走 else，离开前走 finally",
      2
    ]
  },
  {
    "p": 5,
    "name": "打开文件",
    "title": "如何追加又不覆盖旧内容？",
    "intro": "文本模式 r 读，w 写且清空旧内容，a 在末尾追加。用 with 让文件在退出代码块时自动关闭。",
    "formula": "with open(&#x27;a.txt&#x27;, &#x27;a&#x27;, encoding=&#x27;utf-8&#x27;) as f:",
    "ask": "已有文件用 w 模式成功打开后旧内容怎样？",
    "clue": "with open(&#x27;a.txt&#x27;, &#x27;a&#x27;, encoding=&#x27;utf-8&#x27;) as f:",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "保留原文并追加选哪种模式？",
    "solution": "a 表示追加。本题选「a」。",
    "trap": "a 表示追加。",
    "gate": {
      "choices": [
        "rb",
        "a",
        "w",
        "r"
      ],
      "correct": 1,
      "hints": [
        "a 表示追加。",
        "",
        "a 表示追加。",
        "a 表示追加。"
      ]
    },
    "test": [
      "已有文件用 w 模式成功打开后旧内容怎样？",
      [
        "保留",
        "翻倍",
        "清空"
      ],
      2,
      "选「清空」。文本模式 r 读，w 写且清空旧内容，a 在末尾追加。用 with 让文件在退出代码块时自动关闭。 with open(&#x27;a.txt&#x27;, &#x27;a&#x27;, encoding=&#x27;utf-8&#x27;) as f:",
      3
    ]
  },
  {
    "p": 5,
    "name": "读取位置",
    "title": "第二次 read 为何读不到内容？",
    "intro": "read 从当前位置读，无参数时读到末尾。readline 读一行，通常带换行符。seek(0) 可回到文件开头。",
    "formula": "读到文件末尾后再 read() 得空字符串",
    "ask": "要回文件开头用哪个调用？",
    "clue": "读到文件末尾后再 read() 得空字符串",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "文本为 abc，先 read(1) 再 read() 得什么？",
    "solution": "首次已消耗字符 a。本题选「&#x27;bc&#x27;」。",
    "trap": "首次已消耗字符 a。",
    "gate": {
      "choices": [
        "&#x27;abc&#x27;",
        "&#x27;&#x27;",
        "&#x27;a&#x27;",
        "&#x27;bc&#x27;"
      ],
      "correct": 3,
      "hints": [
        "首次已消耗字符 a。",
        "首次已消耗字符 a。",
        "首次已消耗字符 a。",
        ""
      ]
    },
    "test": [
      "要回文件开头用哪个调用？",
      [
        "read(0)",
        "seek(0)",
        "close()"
      ],
      1,
      "选「seek(0)」。read 从当前位置读，无参数时读到末尾。readline 读一行，通常带换行符。seek(0) 可回到文件开头。 读到文件末尾后再 read() 得空字符串",
      4
    ]
  },
  {
    "p": 5,
    "name": "逐行处理",
    "title": "带坏数据的文件怎么求和？",
    "intro": "for line in f 逐行读取。先去掉两端空白，再尝试转成整数。把异常处理放在循环内就能继续读下一行。",
    "formula": "int(line.strip())",
    "ask": "先想一想，文本三行分别为 2、x、5，跳过非法行后总和为几？",
    "clue": "处理 x 时只跳过本行。答案为「7」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "文本三行分别为 2、x、5，跳过非法行后总和为几？",
    "solution": "处理 x 时只跳过本行。本题选「7」。",
    "trap": "把 try 放到循环外会在首个坏值处中断遍历。",
    "gate": {
      "choices": [
        "2",
        "7",
        "0",
        "5"
      ],
      "correct": 1,
      "hints": [
        "处理 x 时只跳过本行。",
        "",
        "处理 x 时只跳过本行。",
        "处理 x 时只跳过本行。"
      ]
    },
    "test": [
      "字符串 &#x27; 8 &#x27; 调用 strip() 后是什么？",
      [
        "8",
        "&#x27;&#x27;",
        "&#x27;8&#x27;"
      ],
      2,
      "选「&#x27;8&#x27;」。for line in f 逐行读取。先去掉两端空白，再尝试转成整数。把异常处理放在循环内就能继续读下一行。 int(line.strip())",
      5
    ],
    "guide": {
      "problem": "UTF-8 文件 n.txt 四行依次为 12、空行、x、-3。写代码求所有合法整数之和并给出结果。",
      "steps": [
        "在循环外初始化总和，使用 with 打开文件。",
        "逐行尝试转换，空行和 x 引发 ValueError，各跳过一轮。",
        "合法整数 12 和 -3 依次累加。"
      ],
      "paper": "s = 0\nwith open(&#x27;n.txt&#x27;, encoding=&#x27;utf-8&#x27;) as f:\n    for line in f:\n        try:\n            s += int(line.strip())\n        except ValueError:\n            continue\nprint(s)\n输出 9。",
      "trap": "把 try 放到循环外会在首个坏值处中断遍历。",
      "bonus": [
        "若文件末尾再追加独立一行 4，结果为几？",
        "此前的异常都已逐行处理。",
        "输出 13。"
      ]
    }
  }
];
