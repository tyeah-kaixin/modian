// 路线只记录用户勾选的任务，闯关、讲义和检测成绩仍由原课程保存。
const sprint = (() => {
  const times = {
    30: ['30 分钟', '考点速记'],
    120: ['2 小时', '大题带练'],
    300: ['5 小时', '练习自测'],
    day: ['1 天以上', '完整闯关']
  };
  const valid = time => Object.hasOwn(times, time);
  const url = (folder,time) => 'sprint.html?course='+folder+'&time='+time;
  const key = (folder,time) => 'sprint:v1:'+folder+':'+time;
  const last = 'sprint:recent';
  function load(name){
    try { return JSON.parse(localStorage.getItem(name)) } catch { return null }
  }
  function recent(){
    const item=load(last);
    if(item && valid(item.time) && typeof item.folder==='string') return item;
  }
  function radios(selected){
    return Object.entries(times).map(([time,[name,goal]])=>
      '<label><input type="radio" name="time" value="'+time+'" '+(time===selected?'checked':'')+'><span>'+name+'<small>'+goal+'</small></span></label>'
    ).join('');
  }

  // 每次生成路线都从现有搜索索引读取章节和知识点标题，避免另存一套目录。
  function plan(course,time){
    const {folder,chapters}=course, data=sprintTopics[folder];
    const tasks=[], groups=[];
    function group(title,advice){
      groups.push({title,advice,items:[]});
    }
    function add(id,kind,title,minutes,chapter,unit,detail={}){
      const file=chapter ? chapters[chapter-1].file : 'review.html';
      const mode=time==='day' && chapter ? 'challenge':'all';
      const href=folder+'/'+file+'?mode='+mode+'&sprint='+time+'&task='+id+'#unit'+unit;
      const task={id,kind,title,minutes,chapter,unit,href,...detail};
      tasks.push(task);
      groups.at(-1).items.push(task);
    }
    function point(type,kind,code,minutes,detail){
      const chapter=Math.floor(code/10), unit=code%10;
      add(type+code,kind,chapters[chapter-1].units[unit-1][0],minutes,chapter,unit,detail);
    }
    function review(unit,kind,title,minutes){
      add('r'+unit,kind,title,minutes,0,unit);
    }

    if(time==='day'){
      group('逐章闯关','每章过 6 关，再做章末检测。已学过的章节会定位到下一关。');
      chapters.forEach(({name},i)=>add('c'+(i+1),'闯关',name,45,i+1,1));
      group('考前总复习','先抽背，再独立做综合题。写完可以展开分步解析。');
      review(1,'抽背','全课考点速查',15);
      review(2,'辨析','易混概念对照',10);
    }else{
      group('考点速记','先回忆关键词和解题方法，再看提醒。熟悉的内容直接勾选。');
      data.quick.forEach(([code,rule,trap])=>point('q','速记',code,4,{rule,trap}));
      if(time==='30'){
        group('最后 10 分钟','对照易混概念，检查做题时最容易漏掉的条件。');
        review(2,'辨析','易混概念对照',5);
      }else{
        if(time==='300'){
          group('互动练习','先猜结果，再调整参数或操作演示，看看哪里和预想不同。');
          data.labs.forEach(code=>point('l','互动',code,15));
        }
        group('大题带练','先自己写出第一步，再跟着解析走一遍，最后核对考场写法。');
        data.guides.forEach(code=>point('g','大题带练',code,time==='120'?15:20));
        if(time==='300'){
          group('章末检测','每章独立做 6 道题，提交后回到错题对应的知识点。');
          data.guides.slice(0,2).forEach(code=>{
            const n=Math.floor(code/10);
            add('e'+n,'章末检测',chapters[n-1].short,25,n,7);
          });
        }
        group('限时自测','先独立作答，再看分步解析，按参考标准给自己打分。');
      }
    }
    if(time!=='30'){
      data.mixed.forEach((title,i)=>{
        if(time!=='120' || i+1===data.priority) review(i+3,'综合题',title,time==='120'?20:25);
      });
      review(7,'自测','全课 7 题自测',time==='120'?20:30);
    }
    if(time!=='120') review(6,'检查','交卷前检查',time==='30'?5:15);

    const total=tasks.reduce((sum,t)=>sum+t.minutes,0);
    function checked(){
      const ids=load(key(folder,time));
      return new Set(tasks.filter(t=>Array.isArray(ids) && ids.includes(t.id)).map(t=>t.id));
    }
    function remember(done){
      try {
        localStorage.setItem(last,JSON.stringify({folder,time,count:done.size,total:tasks.length}));
        return true;
      } catch { return false }
    }
    function save(done){
      try {
        localStorage.setItem(key(folder,time),JSON.stringify([...done]));
        return remember(done);
      } catch { return false }
    }
    const route=url(folder,time);
    const start=t=>t.rule ? route+'#'+t.id : t.href;
    return {groups,tasks,route,total,checked,remember,save,start};
  }
  return {times,valid,url,recent,radios,plan};
})();
