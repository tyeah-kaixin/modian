const practiceSet=topics.map(t=>t.gate);
const chapterLabel=document.body.dataset.label;
const chosen=[],mistake=[],solved=[];
function openAt(i){return !challenge||i<=read.length}
function quick(i){
const q=practiceSet[i],t=topics[i],passed=challenge?read.includes(i):solved[i],selected=passed?q.correct:chosen[i],miss=mistake[i];
const msg=passed?'<b>答对了！</b> '+t.solution:miss!=null?'<b>再想一想　</b>'+q.hints[miss]:'';
const label=i===5?'章末检测':'第 '+(i+2)+' 节';
const picks=q.choices.map((ans,k)=>{
 let state=passed&&k===q.correct?'rightpick':miss===k?'wrongpick':selected===k?'chosen':'';
 return '<button class="'+state+'" aria-pressed="'+(selected===k)+'" '+(passed?'disabled':'')+' onclick="selectPick('+i+','+k+')"><em>'+('ABCD'[k])+'</em>'+ans+'</button>'
}).join('');
let action='<button class="btn primary confirm" onclick="checkGate('+i+')" '+(selected==null||miss===selected?'disabled':'')+'>确认答案 '+icon('check')+'</button>';
if(passed)action=challenge?'<button class="btn primary advance" onclick="go('+(i+1)+')">继续学习 '+icon('next')+'</button>':'<button class="plain" onclick="resetGate('+i+')">再练一次 ↻</button>';
return '<section class="gate '+(passed?'cleared':'')+'" id="practice'+i+'" tabindex="-1"><div class="gatehead"><b>'+icon(passed?'check':challenge?'cup':'hint')+(challenge?'第 0'+(i+1)+' 关':'随堂练习')+'</b><span>'+(passed?(challenge?'已过关':'已答对'):'单选 · '+q.choices.length+' 选 1')+'</span></div><h3 class="prompt">'+(t.singleStem?'选出正确的一项':t.practice)+'</h3><div class="picks">'+picks+'</div><div tabindex="-1" role="status" class="judgement '+(passed?'pass':miss!=null?'fail':'')+'">'+msg+'</div><div class="gatefoot"><span>'+(challenge?icon(passed?'check':'lock')+(passed?'已解锁':'答对解锁')+' · '+label:passed?'不计入章末成绩':'选好后确认，可重试')+'</span>'+action+'</div>'+(!challenge&&!passed?'<details><summary>查看解答</summary><p>'+t.solution+'</p></details>':'')+'</section>'
}
function selectPick(i,k){
 if(!openAt(i)||solved[i]||challenge&&read.includes(i))return;
 chosen[i]=k;
 let box=el('practice'+i);
 box.querySelectorAll('.picks button').forEach((b,j)=>{b.setAttribute('aria-pressed',String(k===j));b.classList.toggle('chosen',k===j&&mistake[i]!==k)});
 box.querySelector('.confirm').disabled=k===mistake[i];tone()
}
function resetGate(i){
 if(challenge)return;
 solved[i]=false;mistake[i]=chosen[i]=null;
 el('practice'+i).outerHTML=quick(i);el('practice'+i).querySelector('button').focus({preventScroll:true})
}
function checkGate(i){
 if(!openAt(i)||solved[i]||challenge&&i!==read.length||chosen[i]==null)return;
 const ok=chosen[i]===practiceSet[i].correct;
 if(ok){
  solved[i]=true;mistake[i]=null;
  if(challenge){read.push(i);reveal();nav();sections[i+1].classList.add('unfold')}
 }else mistake[i]=chosen[i];
 el('practice'+i).outerHTML=quick(i);
 const box=el('practice'+i),message=box.querySelector('.judgement');
 message.focus({preventScroll:true});
 if(box.getBoundingClientRect().bottom>innerHeight-10)box.scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
 if(ok&&challenge&&i===5)yay();else tone(ok)
}
function reveal(){
 sections.forEach((node,i)=>{
  node.hidden=!openAt(i);
  if(i)node.previousElementSibling.hidden=node.hidden;
 });
 document.querySelector('.pager').hidden=challenge&&read.length<6;
 const resume=el('resume');
 resume.hidden=!challenge||read.length===0;
 resume.innerHTML=(read.length===6?'去章末检测':'继续第 '+(read.length+1)+' 关')+icon('next');
 resume.onclick=()=>go(read.length)
}
if(typeof chapterGuides!=='undefined')applyGuides();
function lessonLink(t){
 if(!t.p)return '<span class="video">补充讲义</span>';
 return '<a class="video" href="https://www.bilibili.com/video/'+document.body.dataset.video+'/?p='+t.p+'" target="_blank" rel="noopener">速成课 P'+t.p+' ↗</a>'
}
function study(i){
 const t=topics[i];
 return `<div class="top"><span class="pill">知识点 0${i+1}　${t.name}</span><span class="small">${lessonLink(t)}</span></div>
 <h1>${t.title}</h1><p class="lead">${t.intro}</p>
 ${typeof tutorialFor==="function"?tutorialFor(i):""}
 ${studyFigure(i)}
 ${t.key?'<p class="lead">'+t.key+'</p>':''}
 ${t.extra?`<details class="extra"><summary>${t.extra[0]}</summary><p>${t.extra[1]}</p></details>`:""}
 <section class="focus"><div class="tagrow"><h3>可能怎么考</h3>${t.types.map(k=>'<span>'+k+'</span>').join('')}</div>
 ${t.guide?guideFocus(t):t.problem?'<p>'+t.ask+'</p><p><b>审题要点　</b>'+t.clue+'</p>':'<p>'+t.ask+'</p>'}</section>
 ${t.guide?guideExample(i):!t.problem?'':`<section class="worked"><div class="tagrow"><h3>例题 0${i+1} · ${t.kind}</h3><small>课程模拟题</small></div>
 <p class="problem">${t.problem}</p><h4>解题步骤</h4><ol>${t.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
 <p class="result"><b>答案　</b>${t.answer}</p><p class="trap"><b>易错点　</b>${t.trap}</p></section>`}
 ${t.guide?'':quick(i)}

 <div class="foot studyfoot"><button class="plain" onclick="show(topics[${i}].name,note(${i}))">${icon('book')}考点回顾</button><button class="btn read" onclick="markRead(${i})"></button></div>`
}
function markRead(i){
 if(challenge){go(i+1);return}
 if(!read.includes(i))read.push(i);
 refreshRead();nav();go(i+1)
}
function refreshRead(){
 document.querySelectorAll('.read').forEach((button,i)=>{
  button.innerHTML=(read.includes(i)?'已学 · ':'学完了，')+(i===5?'去检测':'下一节')+icon('next')
 })
}
function outline(){
 show(chapterLabel+' · 题型速查','<p class="small">点题型回看对应知识点和例题。</p>'+topics.map((t,i)=>!openAt(i)?'<div class="review blocknote">0'+(i+1)+'　'+t.name+' · 待解锁</div>':`<div class="review"><button onclick="go(${i})">0${i+1}　${t.name} ↗</button><p><b>${t.types.join(' / ')}</b></p><p>${t.ask}</p></div>`).join(''))
}
function note(i){let t=topics[i];return '<div class="note"><p>'+(t.key||t.intro)+'</p><p style="margin:12px 0"><b>检查思路　</b>'+t.clue+'</p><p>'+t.trap+'</p>'+lessonLink(t)+'</div>'}
el('book').onclick=()=>show(chapterLabel+' · 复习手册','<p class="small">按知识点展开，查看解题要点与速成课分集。</p>'+topics.slice(0,challenge?read.length+1:6).map((t,i)=>'<details class="review" '+(step===i?'open':'')+'><summary>0'+(i+1)+'　'+t.name+'</summary>'+note(i)+'</details>').join(''));
function nav(){
const n=read.length;
el('mprogress').textContent=(step<6?'第 '+(step+1)+' 节':'章末检测')+(challenge?' · 已过 ':' · 已学 ')+n+'/6';
el('nav').innerHTML='<div class="row small" style="margin:0 4px"><span>'+(challenge?'本章已过关':'讲义学习进度')+'</span><span>'+n+' / 6</span></div><div class="progress"><div style="width:'+100*n/6+'%"></div></div><nav>'+units.map((a,i)=>{
const available=openAt(i),won=read.includes(i)||i===6&&complete;
return '<button '+(available?'onclick="go('+i+')"':'disabled title="通过前一关解锁"')+' aria-current="'+(i===step?'location':'false')+'" class="'+(i===step?'on':'')+'"><span class="num mono '+(won?'won':'')+'">'+(!available?icon('lock'):won?icon('check'):i===6?icon('cup'):'0'+(i+1))+'</span>'+a+(i===step?icon('arrow'):'')+'</button>'
}).join('')+'</nav>';
saveProgress()
}
el('menu').onclick=()=>show(chapterLabel+' · 章节目录',el('nav').innerHTML);
const quiz=topics.map(t=>t.test);

// 六题在同一页依次展开，提交一题只更新该题。
function exam(){
 el('unit7').innerHTML=`<div class="row"><span class="pill">${icon('cup')} 章末检测</span><span id="answered" class="mono"></span></div><div id="bands" class="bands"></div><h2>独立试试这 6 道题</h2><div class="how">${icon('hand')}每题选一项，提交后就能看解析。全部提交后，在页尾查看成绩和错题。</div>${quiz.map((_,i)=>'<section class="question" id="q'+i+'"></section>').join('')}<div id="report" aria-live="polite"></div>${bonusProblems()}`;
 quiz.forEach((_,i)=>question(i));stats()
}
function stats(){
 let n=quiz.filter((q,i)=>locked[i]&&results[i]===q[2]).length;
 el('answered').textContent='已交 '+locked.filter(Boolean).length+' / 6';
 el('bands').innerHTML=quiz.map((q,i)=>'<i class="'+(locked[i]?results[i]===q[2]?'good':'bad':'')+'"></i>').join('');
 if(!complete){el('report').innerHTML='<div class="foot"><span class="small">课程自测 · 非校内原题</span><button class="plain" onclick="jump(el(\'q\'+locked.indexOf(false)))">定位未交题 ↑</button></div>';return}
 el('report').innerHTML=`<div class="kicker">${icon('cup')}${chapterLabel} · 检测报告</div><div class="score">${n} / 6</div><h2>${n===6?'全部答对！':'还有 '+(6-n)+' 个知识点值得再练一次'}</h2><p class="small">本次仅统计章末题。回看讲义时，检测成绩会保留。</p>
 ${quiz.map((q,i)=>`<div class="review row"><b style="color:${results[i]===q[2]?green:'#ac4e34'}">${results[i]===q[2]?'✓':'✗'}　${topics[q[4]].name}</b><button onclick="go(${q[4]})">回看例题 ↑</button></div>`).join('')}
 <div class="foot"><button class="btn" onclick="go(0)">回到第一节</button><button class="btn primary" onclick="restart()">重新检测</button></div>`
}
function restart(){results=[];locked.fill(false);complete=false;exam();nav();go(6)}
const units=[...topics.map(t=>t.name),'章末检测'];
el('stage').innerHTML=units.map((name,i)=>(i?`<button class="connector" onclick="go(${i})">${icon('next')}${i===6?'章末检测':'第 0'+(i+1)+' 节 · '+name}</button>`:'')+`<article tabindex="-1" id="unit${i+1}" aria-label="${name}" class="card"></article>`).join('');
const sections=Array.from(document.querySelectorAll('#stage article'));
topics.forEach((_,i)=>sections[i].innerHTML=study(i));
topics.forEach((t,i)=>{if(t.fig && labData[t.fig])redraw(i,labData[t.fig][6])});
refreshRead();

function go(i){el('modal').close();if(!openAt(i)){jump(el('practice'+read.length));return}jump(sections[i])}
function followReading(){
 let index=0;
 for(let i=1;i<sections.length;i++){
  if(sections[i].hidden||sections[i].getBoundingClientRect().top>innerHeight*.36)break;
  index=i
 }
 if(step!==index){step=index;nav()}
}
document.querySelector('.chapter-top small').textContent=challenge?'先读讲义和考点。小题选对后解锁，大题跟着步骤看，点「我看懂了」就能继续。章末大题选做。':'整章自由下滑。小题可重试，大题可直接看步骤，只有章末选择题计分。';
exam();reveal();nav();followReading();

function visitUnit(){if(/^#unit[1-7]$/.test(location.hash)){const i=Number(location.hash.slice(-1))-1;requestAnimationFrame(()=>sections[openAt(i)?i:read.length].scrollIntoView())}}
visitUnit();window.addEventListener('hashchange',visitUnit);
