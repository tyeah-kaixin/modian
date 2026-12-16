const chapter=4;
const topics=[
  {
    "p": 5,
    "name": "类的继承",
    "title": "子类怎样沿用父类行为？",
    "intro": "普通类用 extends 指定一个直接父类。子类可以使用继承到的成员，构造方法不会被继承。",
    "formula": "class Dog extends Animal {}",
    "ask": "一个普通 Java 类最多能有几个直接父类？",
    "clue": "class Dog extends Animal {}",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "Dog extends Animal 中直接父类是谁？",
    "solution": "extends 后面写父类名。本题选「Animal」。",
    "trap": "extends 后面写父类名。",
    "gate": {
      "choices": [
        "Dog",
        "String",
        "Animal",
        "Object"
      ],
      "correct": 2,
      "hints": [
        "extends 后面写父类名。",
        "extends 后面写父类名。",
        "",
        "extends 后面写父类名。"
      ]
    },
    "test": [
      "一个普通 Java 类最多能有几个直接父类？",
      [
        "2",
        "1",
        "无限"
      ],
      1,
      "选「1」。普通类用 extends 指定一个直接父类。子类可以使用继承到的成员，构造方法不会被继承。 class Dog extends Animal {}",
      0
    ]
  },
  {
    "p": 5,
    "name": "构造顺序",
    "title": "先初始化子类还是父类？",
    "intro": "创建子类实例会先完成父类构造，再执行子类构造的其余部分。可用 super(...) 选择父类构造方法。",
    "formula": "沿继承链先父后子",
    "ask": "子类直接调用父类构造方法用什么？",
    "clue": "沿继承链先父后子",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "父构造打印 A，子构造随后打印 B，创建子对象输出什么？",
    "solution": "只考虑题中两条输出语句。本题选「AB」。",
    "trap": "只考虑题中两条输出语句。",
    "gate": {
      "choices": [
        "AB",
        "A",
        "BA",
        "B"
      ],
      "correct": 0,
      "hints": [
        "",
        "只考虑题中两条输出语句。",
        "只考虑题中两条输出语句。",
        "只考虑题中两条输出语句。"
      ]
    },
    "test": [
      "子类直接调用父类构造方法用什么？",
      [
        "new(...)",
        "super(...)",
        "this(...)"
      ],
      1,
      "选「super(...)」。创建子类实例会先完成父类构造，再执行子类构造的其余部分。可用 super(...) 选择父类构造方法。 沿继承链先父后子",
      1
    ]
  },
  {
    "p": 5,
    "name": "重写与多态",
    "title": "用父类引用会调用谁的方法？",
    "intro": "子类重写普通实例方法后，编译时先检查引用类型上能否调用，运行时按实际对象选择实现。",
    "formula": "Animal a = new Dog(); a.speak();",
    "ask": "表达重写意图并由编译器检查用哪个注解？",
    "clue": "Animal a = new Dog(); a.speak();",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "B 重写 A 的实例方法 f，A a=new B()，a.f() 调谁？",
    "solution": "运行时对象是 B。本题选「B的实现」。",
    "trap": "运行时对象是 B。",
    "gate": {
      "choices": [
        "A的实现",
        "两者都调",
        "编译失败",
        "B的实现"
      ],
      "correct": 3,
      "hints": [
        "运行时对象是 B。",
        "运行时对象是 B。",
        "运行时对象是 B。",
        ""
      ]
    },
    "test": [
      "表达重写意图并由编译器检查用哪个注解？",
      [
        "@SuppressWarnings",
        "@Deprecated",
        "@Override"
      ],
      2,
      "选「@Override」。子类重写普通实例方法后，编译时先检查引用类型上能否调用，运行时按实际对象选择实现。 Animal a = new Dog(); a.speak();",
      2
    ]
  },
  {
    "p": 3,
    "name": "抽象类与接口",
    "title": "如何约定不同类都要提供的方法？",
    "intro": "抽象类不能直接实例化。接口可以声明抽象方法，一个具体类可用 implements 实现多个接口并履行这些约定。",
    "formula": "class C implements I, J {}",
    "ask": "能直接 new 一个抽象类本身吗？",
    "clue": "class C implements I, J {}",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "类实现接口用哪个关键字？",
    "solution": "这里只讨论类实现接口的声明。本题选「implements」。",
    "trap": "这里只讨论类实现接口的声明。",
    "gate": {
      "choices": [
        "import",
        "implements",
        "throws",
        "extends"
      ],
      "correct": 1,
      "hints": [
        "这里只讨论类实现接口的声明。",
        "",
        "这里只讨论类实现接口的声明。",
        "这里只讨论类实现接口的声明。"
      ]
    },
    "test": [
      "能直接 new 一个抽象类本身吗？",
      [
        "不能",
        "仅无参时能",
        "能"
      ],
      0,
      "选「不能」。抽象类不能直接实例化。接口可以声明抽象方法，一个具体类可用 implements 实现多个接口并履行这些约定。 class C implements I, J {}",
      3
    ]
  },
  {
    "p": 5,
    "name": "捕获异常",
    "title": "多个 catch 按什么顺序检查？",
    "intro": "try 出现异常时，控制转向首个匹配的 catch。子类异常应写在父类异常前面，避免后面的处理分支不可达。",
    "formula": "先捕获具体类型，再处理一般类型",
    "ask": "先想一想，整数除数变量为 0 时做整数除法，会抛什么？",
    "clue": "整数除零会中断正常计算。答案为「ArithmeticException」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "整数除数变量为 0 时做整数除法，会抛什么？",
    "solution": "整数除零会中断正常计算。本题选「ArithmeticException」。",
    "trap": "出错的表达式没有算出值，因此第二次 print 没有输出数字。",
    "gate": {
      "choices": [
        "ArithmeticException",
        "IOException",
        "不抛异常",
        "NullPointerException"
      ],
      "correct": 0,
      "hints": [
        "",
        "整数除零会中断正常计算。",
        "整数除零会中断正常计算。",
        "整数除零会中断正常计算。"
      ]
    },
    "test": [
      "捕获 Exception 后再捕获 ArithmeticException 会怎样？",
      [
        "忽略前者",
        "编译失败",
        "正常执行"
      ],
      1,
      "选「编译失败」。try 出现异常时，控制转向首个匹配的 catch。子类异常应写在父类异常前面，避免后面的处理分支不可达。 先捕获具体类型，再处理一般类型",
      4
    ],
    "guide": {
      "problem": "int d=0; try { System.out.print(&quot;A&quot;); System.out.print(8/d); } catch(ArithmeticException e){ System.out.print(&quot;B&quot;); } finally { System.out.print(&quot;C&quot;); } 写出输出。",
      "steps": [
        "进入 try，先输出 A。",
        "第二次打印前必须先算 8/d，整数除零抛出异常。",
        "进入匹配的 catch 输出 B，最后进入 finally 输出 C。"
      ],
      "paper": "依次输出 ABC。",
      "trap": "出错的表达式没有算出值，因此第二次 print 没有输出数字。",
      "bonus": [
        "只把 d 改成 2，输出如何变化？",
        "整数除法得到 4，跳过 catch，再执行 finally。",
        "输出 A4C。"
      ]
    }
  },
  {
    "p": 5,
    "name": "抛出与清理",
    "title": "throw 和 throws 分别写在哪？",
    "intro": "throw 在方法体中抛出异常对象，throws 写在方法声明中列出可能抛出的异常。退出 try 结构时通常还会执行 finally。",
    "formula": "throw 抛出，throws 声明，finally 清理",
    "ask": "try 执行 return 且进程正常运行，返回调用者前会执行 finally 吗？",
    "clue": "throw 抛出，throws 声明，finally 清理",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "主动抛出异常对象用哪个关键字？",
    "solution": "要执行的是一条抛出语句。本题选「throw」。",
    "trap": "要执行的是一条抛出语句。",
    "gate": {
      "choices": [
        "finally",
        "throw",
        "throws",
        "catch"
      ],
      "correct": 1,
      "hints": [
        "要执行的是一条抛出语句。",
        "",
        "要执行的是一条抛出语句。",
        "要执行的是一条抛出语句。"
      ]
    },
    "test": [
      "try 执行 return 且进程正常运行，返回调用者前会执行 finally 吗？",
      [
        "不会",
        "会",
        "仅抛异常时会"
      ],
      1,
      "选「会」。throw 在方法体中抛出异常对象，throws 写在方法声明中列出可能抛出的异常。退出 try 结构时通常还会执行 finally。 throw 抛出，throws 声明，finally 清理",
      5
    ]
  }
];
