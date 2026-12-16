const chapter=4;
const topics=[
  {
    "p": 4,
    "name": "行筛选与排序",
    "title": "按成绩从高到低怎么写？",
    "intro": "SELECT 指定输出列，FROM 给出表，WHERE 只留条件为真的行。ORDER BY 后用 DESC 降序，成绩相同时可再按学号升序。",
    "formula": "SELECT sid FROM sc WHERE g &gt;= 60 ORDER BY g DESC",
    "ask": "只想输出不同的学号用哪个关键字？",
    "clue": "SELECT sid FROM sc WHERE g &gt;= 60 ORDER BY g DESC",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "成绩 68、90、55，取及格记录按分数降序，首项多少？",
    "solution": "先排除不及格行。本题选「90」。",
    "trap": "先排除不及格行。",
    "gate": {
      "choices": [
        "55",
        "60",
        "68",
        "90"
      ],
      "correct": 3,
      "hints": [
        "先排除不及格行。",
        "先排除不及格行。",
        "先排除不及格行。",
        ""
      ]
    },
    "test": [
      "只想输出不同的学号用哪个关键字？",
      [
        "DISTINCT",
        "DESC",
        "WHERE"
      ],
      0,
      "选「DISTINCT」。SELECT 指定输出列，FROM 给出表，WHERE 只留条件为真的行。ORDER BY 后用 DESC 降序，成绩相同时可再按学号升序。 SELECT sid FROM sc WHERE g &gt;= 60 ORDER BY g DESC",
      0
    ]
  },
  {
    "p": 4,
    "name": "空值与计数",
    "title": "缺考会不会算进人数？",
    "intro": "NULL 表示缺失或未知。用 IS NULL 检测它。COUNT(*) 数所有行，COUNT(g) 仅数 g 非空的行，AVG(g) 也忽略空值。",
    "formula": "非空均值＝非空值之和 ÷ 非空个数",
    "ask": "g 为 40、NULL、80，AVG(g) 是多少？",
    "clue": "非空均值＝非空值之和 ÷ 非空个数",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "g 为 0、80、NULL，COUNT(g) 是几？",
    "solution": "零分是已知分数。本题选「2」。",
    "trap": "零分是已知分数。",
    "gate": {
      "choices": [
        "2",
        "3",
        "1",
        "0"
      ],
      "correct": 0,
      "hints": [
        "",
        "零分是已知分数。",
        "零分是已知分数。",
        "零分是已知分数。"
      ]
    },
    "test": [
      "g 为 40、NULL、80，AVG(g) 是多少？",
      [
        "40",
        "60",
        "120"
      ],
      1,
      "选「60」。NULL 表示缺失或未知。用 IS NULL 检测它。COUNT(*) 数所有行，COUNT(g) 仅数 g 非空的行，AVG(g) 也忽略空值。 非空均值＝非空值之和 ÷ 非空个数",
      1
    ]
  },
  {
    "p": 4,
    "name": "分组统计",
    "title": "怎样找到至少两人及格的课程？",
    "intro": "先用 WHERE 筛行，再按课号 GROUP BY。每组计算 COUNT(*)，最后用 HAVING 筛组。假设一人一课只有一条记录。",
    "formula": "GROUP BY cid HAVING COUNT(*) &gt;= 2",
    "ask": "先想一想，筛除不足三人的分组应使用什么子句？",
    "clue": "人数要等分组后才能得到。答案为「HAVING」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "筛除不足三人的分组应使用什么子句？",
    "solution": "人数要等分组后才能得到。本题选「HAVING」。",
    "trap": "WHERE 作用在分组之前，不能在这里直接筛 COUNT(*)。",
    "gate": {
      "choices": [
        "HAVING",
        "FROM",
        "WHERE",
        "ORDER"
      ],
      "correct": 0,
      "hints": [
        "",
        "人数要等分组后才能得到。",
        "人数要等分组后才能得到。",
        "人数要等分组后才能得到。"
      ]
    },
    "test": [
      "某课成绩为 52、60、84，先筛及格再计数得几？",
      [
        "2",
        "3",
        "1"
      ],
      0,
      "选「2」。先用 WHERE 筛行，再按课号 GROUP BY。每组计算 COUNT(*)，最后用 HAVING 筛组。假设一人一课只有一条记录。 GROUP BY cid HAVING COUNT(*) &gt;= 2",
      2
    ],
    "guide": {
      "problem": "sc(cid,g) 中有 (A,80)、(A,50)、(A,60)、(B,90)、(B,NULL)。写 SQL 查询至少有两条及格记录的课号与及格记录数，并给出结果。",
      "steps": [
        "用 WHERE g &gt;= 60 排除 50 和 NULL，剩 A 的两行与 B 的一行。",
        "按 cid 分组计数，A 有 2 条，B 有 1 条。",
        "用 HAVING COUNT(*) &gt;= 2 筛掉 B。"
      ],
      "paper": "SELECT cid, COUNT(*) FROM sc WHERE g &gt;= 60 GROUP BY cid HAVING COUNT(*) &gt;= 2 得 (A,2)。",
      "trap": "WHERE 作用在分组之前，不能在这里直接筛 COUNT(*)。",
      "bonus": [
        "原数据把及格条件改成 g &gt;= 80，仍要求至少两条，返回几行？",
        "A、B 现在各有一条达标。",
        "返回 0 行。"
      ]
    }
  },
  {
    "p": 4,
    "name": "内外连接",
    "title": "没选课的学生怎么也能列出来？",
    "intro": "JOIN 按 ON 条件配对。LEFT JOIN 额外保留没有匹配的左表行，右侧各列补 NULL。",
    "formula": "s LEFT JOIN sc ON s.id = sc.sid",
    "ask": "按学号内连接时，学生没有选课记录会产生几行匹配？",
    "clue": "s LEFT JOIN sc ON s.id = sc.sid",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "左表甲乙，右表只有甲的两条选课，左连接共几行？",
    "solution": "乙会得到一行补空记录。本题选「3」。",
    "trap": "乙会得到一行补空记录。",
    "gate": {
      "choices": [
        "3",
        "4",
        "1",
        "2"
      ],
      "correct": 0,
      "hints": [
        "",
        "乙会得到一行补空记录。",
        "乙会得到一行补空记录。",
        "乙会得到一行补空记录。"
      ]
    },
    "test": [
      "按学号内连接时，学生没有选课记录会产生几行匹配？",
      [
        "1",
        "0",
        "2"
      ],
      1,
      "选「0」。JOIN 按 ON 条件配对。LEFT JOIN 额外保留没有匹配的左表行，右侧各列补 NULL。 s LEFT JOIN sc ON s.id = sc.sid",
      3
    ]
  },
  {
    "p": 4,
    "name": "存在性子查询",
    "title": "怎么查出一门也没选的人？",
    "intro": "相关子查询用外层当前学号找选课记录。EXISTS 只关心有没有返回行，NOT EXISTS 在一行也没有时成立。",
    "formula": "NOT EXISTS (SELECT 1 FROM sc WHERE sc.sid = s.id)",
    "ask": "相关子查询返回 0 行，NOT EXISTS 为何？",
    "clue": "NOT EXISTS (SELECT 1 FROM sc WHERE sc.sid = s.id)",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "子查询仅返回一行 NULL，EXISTS 为何？",
    "solution": "返回一行就足够。本题选「真」。",
    "trap": "返回一行就足够。",
    "gate": {
      "choices": [
        "真",
        "假",
        "未知",
        "语法错"
      ],
      "correct": 0,
      "hints": [
        "",
        "返回一行就足够。",
        "返回一行就足够。",
        "返回一行就足够。"
      ]
    },
    "test": [
      "相关子查询返回 0 行，NOT EXISTS 为何？",
      [
        "未知",
        "假",
        "真"
      ],
      2,
      "选「真」。相关子查询用外层当前学号找选课记录。EXISTS 只关心有没有返回行，NOT EXISTS 在一行也没有时成立。 NOT EXISTS (SELECT 1 FROM sc WHERE sc.sid = s.id)",
      4
    ]
  },
  {
    "p": 4,
    "name": "增删改",
    "title": "如何只改指定学生的成绩？",
    "intro": "INSERT 增行，UPDATE 修改已有行，DELETE 删行。更新时用 WHERE 明确目标，先用相同条件查询可以核对范围。",
    "formula": "UPDATE sc SET g = 80 WHERE sid = 1 AND cid = &#x27;A&#x27;",
    "ask": "一张普通表有 12 行，无约束阻碍，DELETE 不写 WHERE 删几行？",
    "clue": "UPDATE sc SET g = 80 WHERE sid = 1 AND cid = &#x27;A&#x27;",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "修改已有分数应使用什么？",
    "solution": "成绩所在的行已经存在。本题选「UPDATE」。",
    "trap": "成绩所在的行已经存在。",
    "gate": {
      "choices": [
        "CREATE",
        "UPDATE",
        "INSERT",
        "SELECT"
      ],
      "correct": 1,
      "hints": [
        "成绩所在的行已经存在。",
        "",
        "成绩所在的行已经存在。",
        "成绩所在的行已经存在。"
      ]
    },
    "test": [
      "一张普通表有 12 行，无约束阻碍，DELETE 不写 WHERE 删几行？",
      [
        "12",
        "1",
        "0"
      ],
      0,
      "选「12」。INSERT 增行，UPDATE 修改已有行，DELETE 删行。更新时用 WHERE 明确目标，先用相同条件查询可以核对范围。 UPDATE sc SET g = 80 WHERE sid = 1 AND cid = &#x27;A&#x27;",
      5
    ]
  }
];
