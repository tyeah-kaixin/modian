(() => {
  const get=id=>document.getElementById(id);
  const params=new URLSearchParams(location.search);
  const course=studyIndex.find(c=>c.folder===params.get('course'));
  const time=params.get('time') || '120';
  if(!course || !sprint.valid(time) || !Object.hasOwn(sprintTopics,course.folder)){
    get('steps').innerHTML='<div class="paper error"><h1>请选择课程和时间</h1><a class="go" href="index.html">返回课程目录 →</a></div>';
    document.querySelector('footer').hidden=true;
    return;
  }
  const plan=sprint.plan(course,time);
  const times=document.querySelector('.times');
  const progress=document.querySelector('progress');
  const next=get('next');
  const caption=sprint.times[time][0];
  document.title=course.title+' · '+caption+'复习路线｜New_idea';
  get('summary').hidden=false;
  document.querySelector('h1').textContent=course.title;
  document.querySelector('.jump-link').href='index.html?course='+course.folder;
  times.innerHTML=sprint.radios(time);
  times.addEventListener('change',e=>location.assign(sprint.url(course.folder,e.target.value)));
  progress.max=plan.tasks.length;

  const actions={速记:'看讲义',互动:'动手试试',大题带练:'看步骤',闯关:'去闯关',综合题:'去做题',检查:'逐项检查',自测:'去自测',章末检测:'去检测',抽背:'去抽背',辨析:'看对照'};
  function taskRow(t){
    const label=t.chapter?'第 '+t.chapter+' 章'+(t.unit<7 && t.kind!=='闯关'?' · 第 '+t.unit+' 节':''):'考前总复习';
    const row=document.createElement('div');
    row.className='task';
    row.id=t.id;
    row.tabIndex=-1;
    row.innerHTML=`<label class="tick"><input type="checkbox"><span aria-hidden="true">✓</span></label>
      <div class="content">
        <div class="line"><small>${t.kind}</small> ${label}<b>${t.minutes} 分钟</b></div>
        <h3></h3>
        ${t.rule?'<p class="rule"></p><p class="trap"><strong>别漏了</strong> </p>':''}
        <a href="${t.href}">${actions[t.kind]} →</a>
      </div>`;
    row.querySelector('h3').textContent=t.title;
    const box=row.querySelector('input');
    box.setAttribute('aria-label','已完成 · '+t.title);
    if(t.rule){
      row.querySelector('.rule').textContent=t.rule;
      row.querySelector('.trap').append(t.trap);
    }
    return row;
  }
  plan.groups.forEach(({title,advice,items},i)=>{
    const section=document.createElement('section');
    section.id='phase'+(i+1);
    const shortcut=document.createElement('a');
    shortcut.href='#'+section.id;
    shortcut.textContent=title+' ↓';
    get('shortcuts').append(shortcut);
    const mins=items.reduce((sum,t)=>sum+t.minutes,0);
    section.innerHTML=`<div class="group"><h2><span>0${i+1}</span>${title}</h2><b>${mins} 分钟</b></div><p>${advice}</p>`;
    const article=document.createElement('div');
    article.className='paper';
    article.append(...items.map(taskRow));
    section.append(article);
    get('steps').append(section);
  });
  get('steps').insertAdjacentHTML('beforeend','<div class="end"><a href="#summary">回到路线顶部 ↑</a><a href="'+course.folder+'/review.html?mode=all">考前总复习 ↗</a></div>');

  function render(done){
    let left=0;
    for(const t of plan.tasks){
      const checked=done.has(t.id),row=get(t.id);
      row.classList.toggle('done',checked);
      row.querySelector('input').checked=checked;
      if(!checked)left+=t.minutes;
    }
    const first=plan.tasks.find(t=>!done.has(t.id));
    progress.value=done.size;
    get('finished').textContent='已完成 '+done.size+' / '+plan.tasks.length;
    get('remaining').textContent=left?'剩余约 '+left+' 分钟':'全部完成！';
    next.textContent=(!first?'回顾考点':done.size?'继续复习':'开始复习')+' →';
    next.href=first?'#'+first.id:'#'+plan.tasks[0].id;
  }
  function noStorage(){
    get('note').textContent='浏览器存储不可用，离开本页后勾选记录会丢失。';
  }
  function refresh(){
    times.querySelector('input[value="'+time+'"]').checked=true;
    const done=plan.checked();
    render(done);
    if(!plan.remember(done))noStorage();
  }
  get('steps').addEventListener('change',event=>{
    const row=event.target.closest('.task');
    if(!row)return;
    const done=new Set([...document.querySelectorAll('.tick input:checked')].map(box=>box.closest('.task').id));
    render(done);
    if(!plan.save(done))noStorage();
  });
  // 返回时同步其他页面刚刚记录的勾选状态。
  window.addEventListener('pageshow',refresh);
  window.addEventListener('storage',()=>render(plan.checked()));
  refresh();
})();
