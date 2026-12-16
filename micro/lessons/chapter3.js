const chapter=3;
const topics=[
  {
    "p": 11,
    "name": "边际效用",
    "title": "多喝一杯有多开心？",
    "intro": "总效用记录累计满足。边际效用只看追加这一杯带来的增量，增量为正时总量还在上升。",
    "formula": "MU＝ΔTU/ΔQ",
    "ask": "边际效用为负时总效用？",
    "clue": "MU＝ΔTU/ΔQ",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "总效用从 12 增至 17，多吃一份的 MU？",
    "solution": "MU＝ΔTU/ΔQ。本题选「5」。",
    "trap": "MU＝ΔTU/ΔQ。",
    "gate": {
      "choices": [
        "5",
        "17",
        "29",
        "12"
      ],
      "correct": 0,
      "hints": [
        "",
        "MU＝ΔTU/ΔQ。",
        "MU＝ΔTU/ΔQ。",
        "MU＝ΔTU/ΔQ。"
      ]
    },
    "test": [
      "边际效用为负时总效用？",
      [
        "不变",
        "下降",
        "上升"
      ],
      1,
      "选「下降」。总效用记录累计满足。边际效用只看追加这一杯带来的增量，增量为正时总量还在上升。 MU＝ΔTU/ΔQ",
      0
    ]
  },
  {
    "p": 12,
    "name": "预算线",
    "title": "两种商品最多买多少？",
    "intro": "横轴 X、纵轴 Y。把收入全部花在 X 上得到横截距，全部花在 Y 上得到纵截距。",
    "formula": "PxX＋PyY＝M，斜率＝−Px/Py",
    "ask": "Px＝4，Py＝2，预算线斜率？",
    "clue": "PxX＋PyY＝M，斜率＝−Px/Py",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "收入 60，X 单价 5，横截距？",
    "solution": "PxX＋PyY＝M，斜率＝−Px/Py。本题选「12」。",
    "trap": "PxX＋PyY＝M，斜率＝−Px/Py。",
    "gate": {
      "choices": [
        "12",
        "300",
        "60",
        "5"
      ],
      "correct": 0,
      "hints": [
        "",
        "PxX＋PyY＝M，斜率＝−Px/Py。",
        "PxX＋PyY＝M，斜率＝−Px/Py。",
        "PxX＋PyY＝M，斜率＝−Px/Py。"
      ]
    },
    "test": [
      "Px＝4，Py＝2，预算线斜率？",
      [
        "−0.5",
        "2",
        "−2"
      ],
      2,
      "选「−2」。横轴 X、纵轴 Y。把收入全部花在 X 上得到横截距，全部花在 Y 上得到纵截距。 PxX＋PyY＝M，斜率＝−Px/Py",
      1
    ]
  },
  {
    "p": 12,
    "name": "无差异曲线",
    "title": "同样满意意味着什么？",
    "intro": "一条无差异曲线上的不同组合给消费者同样的满足。偏好满足严格单调性时，东北方的组合更好。",
    "formula": "同一条曲线 → 效用相同",
    "ask": "同一消费者不同效用水平的无差异曲线能相交吗？",
    "clue": "同一条曲线 → 效用相同",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "同一条无差异曲线上相等的是？",
    "solution": "同一条曲线 → 效用相同。本题选「效用」。",
    "trap": "同一条曲线 → 效用相同。",
    "gate": {
      "choices": [
        "数量",
        "支出",
        "效用",
        "单价"
      ],
      "correct": 2,
      "hints": [
        "同一条曲线 → 效用相同。",
        "同一条曲线 → 效用相同。",
        "",
        "同一条曲线 → 效用相同。"
      ]
    },
    "test": [
      "同一消费者不同效用水平的无差异曲线能相交吗？",
      [
        "不能",
        "必须",
        "能"
      ],
      0,
      "选「不能」。一条无差异曲线上的不同组合给消费者同样的满足。偏好满足严格单调性时，东北方的组合更好。 同一条曲线 → 效用相同",
      2
    ]
  },
  {
    "p": 11,
    "name": "等边际原则",
    "title": "最后一块钱花在哪儿？",
    "intro": "在可分且存在内点最优的题里，先比每元钱带来的边际效用。把支出转向更高的一方。",
    "formula": "MUx/Px＝MUy/Py",
    "ask": "内点最优通常相等的是？",
    "clue": "MUx/Px＝MUy/Py",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "X 每元效用 4，Y 每元效用 2，应先增加哪种支出？",
    "solution": "MUx/Px＝MUy/Py。本题选「X」。",
    "trap": "MUx/Px＝MUy/Py。",
    "gate": {
      "choices": [
        "Y",
        "X",
        "都减少",
        "不变"
      ],
      "correct": 1,
      "hints": [
        "MUx/Px＝MUy/Py。",
        "",
        "MUx/Px＝MUy/Py。",
        "MUx/Px＝MUy/Py。"
      ]
    },
    "test": [
      "内点最优通常相等的是？",
      [
        "商品数量",
        "每元边际效用",
        "两种价格"
      ],
      1,
      "选「每元边际效用」。在可分且存在内点最优的题里，先比每元钱带来的边际效用。把支出转向更高的一方。 MUx/Px＝MUy/Py",
      3
    ]
  },
  {
    "p": 12,
    "name": "边际替代率",
    "title": "愿意拿多少 Y 换一单位 X？",
    "intro": "在同一效用曲线上，多得一点 X 时愿放弃的 Y 用斜率绝对值表示。光滑内点最优时与预算线相切。",
    "formula": "MRSxy＝MUx/MUy＝Px/Py（内点最优）",
    "ask": "最优切点处 MRS 对应？",
    "clue": "MRSxy＝MUx/MUy＝Px/Py（内点最优）",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "MUx＝6，MUy＝3，MRS 为？",
    "solution": "MRSxy＝MUx/MUy＝Px/Py（内点最优）。本题选「2」。",
    "trap": "MRSxy＝MUx/MUy＝Px/Py（内点最优）。",
    "gate": {
      "choices": [
        "3",
        "9",
        "2",
        "0.5"
      ],
      "correct": 2,
      "hints": [
        "MRSxy＝MUx/MUy＝Px/Py（内点最优）。",
        "MRSxy＝MUx/MUy＝Px/Py（内点最优）。",
        "",
        "MRSxy＝MUx/MUy＝Px/Py（内点最优）。"
      ]
    },
    "test": [
      "最优切点处 MRS 对应？",
      [
        "总效用",
        "收入",
        "价格比"
      ],
      2,
      "选「价格比」。在同一效用曲线上，多得一点 X 时愿放弃的 Y 用斜率绝对值表示。光滑内点最优时与预算线相切。 MRSxy＝MUx/MUy＝Px/Py（内点最优）",
      4
    ]
  },
  {
    "p": 12,
    "name": "最优消费束",
    "title": "如何联立求解？",
    "intro": "对于 U＝XY，边际效用分别为 Y 和 X。切点条件化为两种商品上花的钱相等，再代预算。",
    "formula": "U＝XY 时 PxX＝PyY＝M/2",
    "ask": "先想一想，U＝XY，M＝100，Px＝10，最优 X 为？",
    "clue": "U＝XY 时 PxX＝PyY＝M/2。答案为「5」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "U＝XY，M＝100，Px＝10，最优 X 为？",
    "solution": "U＝XY 时 PxX＝PyY＝M/2。本题选「5」。",
    "trap": "相等的是支出，两种商品的数量可以不同。",
    "gate": {
      "choices": [
        "5",
        "50",
        "10",
        "20"
      ],
      "correct": 0,
      "hints": [
        "",
        "U＝XY 时 PxX＝PyY＝M/2。",
        "U＝XY 时 PxX＝PyY＝M/2。",
        "U＝XY 时 PxX＝PyY＝M/2。"
      ]
    },
    "test": [
      "U＝XY，M＝80，Py＝4，最优 Y 为？",
      [
        "4",
        "20",
        "10"
      ],
      2,
      "选「10」。对于 U＝XY，边际效用分别为 Y 和 X。切点条件化为两种商品上花的钱相等，再代预算。 U＝XY 时 PxX＝PyY＝M/2",
      5
    ],
    "guide": {
      "problem": "U＝XY，预算 60，X、Y 单价分别为 5、3。求最优组合。",
      "steps": [
        "写出 5X＋3Y＝60。",
        "切点条件 Y/X＝5/3，即 3Y＝5X。",
        "两项支出各 30，解得 X＝6，Y＝10。"
      ],
      "paper": "最优组合为 (6,10)，U＝60",
      "trap": "相等的是支出，两种商品的数量可以不同。",
      "bonus": [
        "若 X 单价降到 3 呢？",
        "效用函数未变，两项仍各花 30。",
        "X＝10，Y＝10。"
      ]
    }
  }
];
