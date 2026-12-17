// 各表均使用讲义原题的数据。切换步骤只影响例题，不改变闯关进度。
(() => {
  const traces = {
    '行筛选与排序': [
      ['原表','sid g','3 85|1 60|2 85|4 58','先找不满足 g ≥ 60 的行。'],
      ['筛选','sid g','3 85|1 60|2 85','学号 4 的成绩只有 58，被排除。60 分压线保留。'],
      ['排序','sid g','2 85|3 85|1 60','两个 85 分并列，再按学号从小到大排，2 排在 3 前面。']
    ],
    '空值与计数': [
      ['原表','行号 g','1 0|2 80|3 NULL|4 70|5 NULL','左侧行号仅用来定位。0 表示有成绩，NULL 表示没有给出值。'],
      ['有成绩的行','行号 g','1 0|2 80|4 70','COUNT(g) 和 AVG(g) 都只考虑这三行，0 分也计入人数。'],
      ['结果','总行数 有成绩 平均分','5 3 50','COUNT(*) 仍然看到全部五行。平均分是 (0＋80＋70) ÷ 3，不能除以 5。']
    ],
    '分组统计': [
      ['原表','cid g','A 90|A 75|A 59|B 62|B 46|C 58','先判断每条成绩是否及格。'],
      ['WHERE','cid g','A 90|A 75|B 62','C 唯一的一条记录被剔除，后面不会产生 C 组。'],
      ['分组','cid 及格人数','A 2|B 1','现在一行代表一门课，每组数一数及格记录。'],
      ['HAVING','cid 及格人数','A 2','只保留及格人数至少为 2 的组。B 的那位同学虽及格，整组人数却不足。']
    ],
    '内外连接': [
      ['逐人匹配','id 匹配的课','1 A、B|2 无|3 B','沿左表依次找出右表中学号相同的所有记录。'],
      ['内连接对照','id cid','1 A|1 B|3 B','内连接只返回配对成功的行。学号 1 配对两次，所以占两行。'],
      ['题中左连接','id cid','1 A|1 B|2 NULL|3 B','左连接还要保留左表中没有匹配的学生。学号 2 右侧的课号补 NULL。']
    ],
    '存在性子查询': [
      ['外层逐行','id 已选课程','1 A、B|2 B|3 无','每轮先确定一个外层学生，内层只查这名学生的 A 课。'],
      ['检查内层','id 找到A课 NOT EXISTS','1 是 假|2 否 真|3 否 真','只要找到一行，EXISTS 就为真，取反后这名学生被排除。'],
      ['外层结果','id','2|3','只选了 B 的学生和完全没选课的学生，都没有选 A。']
    ],
    '增删改': [
      ['原表','sid cid g','1 A 70|1 B 85|2 A 90','学号 1 出现两次，课程 A 也出现两次。要一起限定，才能定位一行。'],
      ['更新','sid cid g','1 A 78|1 B 85|2 A 90','UPDATE 只把第一行的 70 改成 78，记录数仍为 3。'],
      ['插入','sid cid g','1 A 78|1 B 85|2 A 90|2 B 88','INSERT 添加学生 2 的 B 课成绩。对照上一步，看新记录的三个值。']
    ]
  };
  const snapshot = ([label,head,body,note]) => {
    const cells = (line,tag) => line.split(' ').map(t=>'<'+tag+'>'+t+'</'+tag+'>').join('');
    return '<table aria-label="'+label+'"><thead><tr>'+cells(head,'th')+'</tr></thead><tbody>'+
      body.split('|').map(line=>'<tr>'+cells(line,'td')+'</tr>').join('')+'</tbody></table><p>'+note+'</p>';
  };
  window.tutorialDemo = name => {
    const trace=traces[name];
    if (!trace) return '';
    return '<div class="sql-trace" data-trace="'+name+'">点按钮，逐步看表里的行怎么变。<div>'+
      trace.map(([label],i)=>'<button type="button" aria-pressed="'+(i===0)+'">'+label+'</button>').join('')+
      '</div><div aria-live="polite">'+snapshot(trace[0])+'</div></div>';
  };
  document.addEventListener('click',event=>{
    const button=event.target.closest('.sql-trace button');
    if (!button) return;
    const box=button.closest('.sql-trace');
    const buttons=[...box.querySelectorAll('button')];
    for(const b of buttons)b.setAttribute('aria-pressed',String(b===button));
    box.lastElementChild.innerHTML=snapshot(traces[box.dataset.trace][buttons.indexOf(button)]);
  });
})();
