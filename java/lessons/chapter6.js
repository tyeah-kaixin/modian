const chapter=6;
const topics=[
  {
    "p": 7,
    "name": "任务与线程",
    "title": "写好 run 就自动并发了吗？",
    "intro": "Runnable 描述任务，run 保存工作内容。把任务交给 Thread 后还要启动线程，创建对象本身不会开始并发执行。",
    "formula": "Thread t = new Thread(task);",
    "ask": "只执行 new Thread(task) 后新线程状态是什么？",
    "clue": "Thread t = new Thread(task);",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "Runnable 需要实现哪个方法？",
    "solution": "接口约定的是任务内容。本题选「run()」。",
    "trap": "接口约定的是任务内容。",
    "gate": {
      "choices": [
        "sleep()",
        "run()",
        "start()",
        "join()"
      ],
      "correct": 1,
      "hints": [
        "接口约定的是任务内容。",
        "",
        "接口约定的是任务内容。",
        "接口约定的是任务内容。"
      ]
    },
    "test": [
      "只执行 new Thread(task) 后新线程状态是什么？",
      [
        "NEW",
        "RUNNABLE",
        "TERMINATED"
      ],
      0,
      "选「NEW」。Runnable 描述任务，run 保存工作内容。把任务交给 Thread 后还要启动线程，创建对象本身不会开始并发执行。 Thread t = new Thread(task);",
      0
    ]
  },
  {
    "p": 7,
    "name": "启动与直接调用",
    "title": "start 和 run 差在哪里？",
    "intro": "start 启动新线程执行任务。当前线程直接调用普通 Thread 对象的 run 只是普通方法调用。一个 Thread 实例最多成功启动一次。",
    "formula": "t.start() 请求启动线程",
    "ask": "同一个已启动过的 Thread 再次 start 会怎样？",
    "clue": "t.start() 请求启动线程",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "主线程直接调用普通 t.run()，任务在哪执行？",
    "solution": "没有调用 start。本题选「主线程」。",
    "trap": "没有调用 start。",
    "gate": {
      "choices": [
        "两个线程",
        "新线程",
        "随机",
        "主线程"
      ],
      "correct": 3,
      "hints": [
        "没有调用 start。",
        "没有调用 start。",
        "没有调用 start。",
        ""
      ]
    },
    "test": [
      "同一个已启动过的 Thread 再次 start 会怎样？",
      [
        "重启",
        "被忽略",
        "抛异常"
      ],
      2,
      "选「抛异常」。start 启动新线程执行任务。当前线程直接调用普通 Thread 对象的 run 只是普通方法调用。一个 Thread 实例最多成功启动一次。 t.start() 请求启动线程",
      1
    ]
  },
  {
    "p": 7,
    "name": "等待结束",
    "title": "怎样保证先拿到工作结果？",
    "intro": "t 已启动时，调用无参 t.join() 让当前线程等待 t 终止。正常返回后，t 完成的写入对当前线程可见。",
    "formula": "t.start(); t.join(); 再读结果",
    "ask": "t 只输出 A，主线程在 t 启动且 join 正常返回后输出 B，顺序为何？",
    "clue": "t.start(); t.join(); 再读结果",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "主线程执行 t.join()，等待谁结束？",
    "solution": "看 join 点号前的对象。本题选「t」。",
    "trap": "看 join 点号前的对象。",
    "gate": {
      "choices": [
        "t",
        "主线程",
        "全部线程",
        "任意线程"
      ],
      "correct": 0,
      "hints": [
        "",
        "看 join 点号前的对象。",
        "看 join 点号前的对象。",
        "看 join 点号前的对象。"
      ]
    },
    "test": [
      "t 只输出 A，主线程在 t 启动且 join 正常返回后输出 B，顺序为何？",
      [
        "BA",
        "都可能",
        "AB"
      ],
      2,
      "选「AB」。t 已启动时，调用无参 t.join() 让当前线程等待 t 终止。正常返回后，t 完成的写入对当前线程可见。 t.start(); t.join(); 再读结果",
      2
    ]
  },
  {
    "p": 7,
    "name": "共享计数",
    "title": "两个线程各加一次为何只增加一？",
    "intro": "count++ 包含读、加一和写回。两线程若都读到相同旧值，后写会覆盖前写。仅用 volatile 不能保证复合操作原子化。",
    "formula": "一次自增可拆为读、算、写",
    "ask": "只加 volatile 能保证自增原子性吗？",
    "clue": "一次自增可拆为读、算、写",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "count 初始为 0，两线程都读到 0 后各写回加一结果，最终为几？",
    "solution": "两次写回的数相同。本题选「1」。",
    "trap": "两次写回的数相同。",
    "gate": {
      "choices": [
        "1",
        "3",
        "0",
        "2"
      ],
      "correct": 0,
      "hints": [
        "",
        "两次写回的数相同。",
        "两次写回的数相同。",
        "两次写回的数相同。"
      ]
    },
    "test": [
      "只加 volatile 能保证自增原子性吗？",
      [
        "不能",
        "取决于初值",
        "能"
      ],
      0,
      "选「不能」。count++ 包含读、加一和写回。两线程若都读到相同旧值，后写会覆盖前写。仅用 volatile 不能保证复合操作原子化。 一次自增可拆为读、算、写",
      3
    ]
  },
  {
    "p": 7,
    "name": "同步互斥",
    "title": "怎样防止自增相互覆盖？",
    "intro": "synchronized 保证同一时刻只有一个线程持有同一个对象的监视器锁。保护同一计数器时各线程要用同一把锁。",
    "formula": "synchronized(lock){ count++; }",
    "ask": "先想一想，两线程使用不同的新对象作锁，能保证互斥吗？",
    "clue": "不同对象的锁可以同时持有。答案为「不能」。",
    "types": [
      "大题带练",
      "分步推演"
    ],
    "kind": "单选题",
    "practice": "两线程使用不同的新对象作锁，能保证互斥吗？",
    "solution": "不同对象的锁可以同时持有。本题选「不能」。",
    "trap": "循环内各自 new Object() 会产生不同的锁，无法保证互斥。",
    "gate": {
      "choices": [
        "只看线程名",
        "只看优先级",
        "能",
        "不能"
      ],
      "correct": 3,
      "hints": [
        "不同对象的锁可以同时持有。",
        "不同对象的锁可以同时持有。",
        "不同对象的锁可以同时持有。",
        ""
      ]
    },
    "test": [
      "实例同步方法默认锁定谁？",
      [
        "this",
        "当前线程",
        "参数对象"
      ],
      0,
      "选「this」。synchronized 保证同一时刻只有一个线程持有同一个对象的监视器锁。保护同一计数器时各线程要用同一把锁。 synchronized(lock){ count++; }",
      4
    ],
    "guide": {
      "problem": "count 初值为 0。两个线程分别做 100 次和 150 次自增。写出使用同一对象 lock 的同步语句，并求主线程在两个线程 join 正常返回后读到的值。",
      "steps": [
        "每次自增的读、算、写都需要受保护。",
        "让两个线程对同一个 lock 加锁，完整执行一次 count++ 后再释放。",
        "两个线程都结束后，已完成的自增次数是 100＋150。"
      ],
      "paper": "每次执行 synchronized(lock){ count++; }，最终 count=250。",
      "trap": "循环内各自 new Object() 会产生不同的锁，无法保证互斥。",
      "bonus": [
        "若初值为 10，两个线程在同一把锁下各加 80 次，两个 join 后值为几？",
        "初值加上两组完整更新。",
        "10＋80＋80＝170。"
      ]
    }
  },
  {
    "p": 7,
    "name": "休眠与等待",
    "title": "sleep 会让出已持有的锁吗？",
    "intro": "Thread.sleep 暂停当前线程但不释放已持有的监视器锁。对象的 wait 必须在持有该对象监视器时调用，等待期间会释放该对象的锁。",
    "formula": "sleep 保留锁，wait 释放对应的锁",
    "ask": "正常调用 obj.wait() 前必须持有什么？",
    "clue": "sleep 保留锁，wait 释放对应的锁",
    "types": [
      "单选题"
    ],
    "kind": "单选题",
    "practice": "线程持有对象锁时调用 sleep，该锁怎样？",
    "solution": "休眠和解锁是两件事。本题选「仍持有」。",
    "trap": "休眠和解锁是两件事。",
    "gate": {
      "choices": [
        "销毁",
        "立即释放",
        "仍持有",
        "转给主线程"
      ],
      "correct": 2,
      "hints": [
        "休眠和解锁是两件事。",
        "休眠和解锁是两件事。",
        "",
        "休眠和解锁是两件事。"
      ]
    },
    "test": [
      "正常调用 obj.wait() 前必须持有什么？",
      [
        "类加载器",
        "obj的监视器锁",
        "文件句柄"
      ],
      1,
      "选「obj的监视器锁」。Thread.sleep 暂停当前线程但不释放已持有的监视器锁。对象的 wait 必须在持有该对象监视器时调用，等待期间会释放该对象的锁。 sleep 保留锁，wait 释放对应的锁",
      5
    ]
  }
];
