(() => {
  const params=new URLSearchParams(location.search);
  const folder=document.body.dataset.subject || 'analog';
  const time=params.get('sprint');
  const course=studyIndex.find(c=>c.folder===folder);
  if(!course || !sprint.valid(time) || !Object.hasOwn(sprintTopics,folder))return;
  const plan=sprint.plan(course,time);
  const index=plan.tasks.findIndex(t=>t.id===params.get('task'));
  const item=plan.tasks[index];
  if(!item || new URL('../'+item.href,location.href).pathname!==location.pathname)return;
  const back='../'+plan.route+'#'+item.id;
  const dock=document.createElement('div');
  dock.id='sprint-dock';
  dock.setAttribute('role','navigation');
  dock.setAttribute('aria-label','复习路线');
  dock.innerHTML='<div><a class="back" href="'+back+'">← 复习路线</a><button class="where"></button><button class="mark"></button></div>';
  document.body.append(dock);
  document.documentElement.classList.add('on-sprint');
  const mark=dock.querySelector('.mark'),where=dock.querySelector('.where');
  where.textContent=(index+1)+'/'+plan.tasks.length+' · '+item.title;
  where.title='定位到本项 · '+item.title;
  function locate(){
    const chapter=item.kind==='闯关';
    const card=document.getElementById('unit'+(chapter?Math.min(read.length+1,7):item.unit));
    const child=item.kind==='大题带练'?'.guided':item.kind==='互动'?'.hands':null;
    const target=(child && card.querySelector(child)) || card;
    target.scrollIntoView({block:'start',behavior:'instant'});
  }
  where.onclick=locate;
  // 讲义会在第一帧滚到知识点。等页面定位后，再对准带练或互动本身。
  function position(){
    if(location.hash==='#unit'+item.unit)requestAnimationFrame(()=>requestAnimationFrame(locate));
  }
  if(document.readyState==='complete')position();
  else window.addEventListener('load',position,{once:true});

  function update(){
    const done=plan.checked();
    mark.textContent=done.has(item.id)?'已完成 · 继续':'完成并继续 →';
  }
  function finish(){
    const done=plan.checked();
    done.add(item.id);
    if(!plan.save(done)){
      mark.textContent='未能保存 · 返回';
      mark.onclick=()=>location.assign(back);
      return;
    }
    const order=[...plan.tasks.slice(index+1),...plan.tasks.slice(0,index)];
    const next=order.find(t=>!done.has(t.id));
    location.assign('../'+(next?plan.start(next):plan.route));
  }
  // 在带练里点原来的「我看懂了」，照常记录讲义阅读状态，再进入路线的下一项。
  if(item.kind==='大题带练'){
    const understood=document.querySelector('#unit'+item.unit+' .acknowledge');
    if(understood){
      understood.textContent='我看懂了，继续路线 →';
      understood.addEventListener('click',finish);
    }
  }
  mark.onclick=finish;
  window.addEventListener('storage',update);
  window.addEventListener('pageshow',update);
  update();
})();
