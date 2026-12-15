const recall=(i,u,label)=>'<a href="'+files[i]+modeQuery+'#unit'+u+'">'+label+' ↗</a>';
function list(){return chapters.map(([name,type,rule,trap,u,w],i)=>'<div class="recap"><h3>0'+(i+1)+'　'+name+'</h3><p class="small">'+type+'</p><p>'+rule+'</p><details><summary>易错提醒与对应例题</summary><p>'+trap+'</p>'+recall(i,u,'看例题')+recall(i,w,'对照复习')+recall(i,7,'本章检测')+'</details></div>').join('')}
function outline(){show('考前题型速查',chapters.map(([name,type],i)=>'<div class="recap"><h3>'+name+'</h3><p>'+type+'</p>'+recall(i,chapters[i][4],'回看讲义')+'</div>').join(''))}
el('book').onclick=()=>show('四章速记',list());
let cardNo=0,deck=chapters.map((_,i)=>i),again=[];
function cards(){
let q=deck[cardNo];let box=el('flash');box.innerHTML=hands('考前抽背 · '+Math.min(cardNo+1,deck.length)+' / '+deck.length,'<div id="recite"></div>','newDeck()');
el('recite').innerHTML=q===undefined?'<div class="goal">这轮完成了！'+(again.length?'还有 '+again.length+' 个考点需要回看。':'四章要点已过完。')+'</div><div class="manip"><button class="pulsebtn" onclick="newDeck(true)">'+(again.length?'只练没记住的':'再来一轮')+'</button></div>':'<h3 style="text-align:center;margin:16px 0 6px">'+prompts[q]+'</h3><p class="goal">先自己想一遍，再翻开核对。</p><div class="manip"><button class="pulsebtn" onclick="revealCard()">翻开答案</button></div>'
}
function revealCard(){let k=deck[cardNo];el('recite').innerHTML='<p class="goal">'+shortAnswers[k]+'</p><div class="manip"><button class="pulsebtn" onclick="rateCard(false)">再练一次</button><button class="pulsebtn" onclick="rateCard(true)">记住了 ✓</button>'+recall(k,[6,6,5,4][k],'看例题')+'</div>'}
function rateCard(ok){if(!ok)again.push(deck[cardNo]);cardNo++;cards()}
function newDeck(repeat=false){deck=repeat&&again.length?[...again]:chapters.map((_,i)=>i);cardNo=0;again=[];cards()}

function reviewCard(i){
let body='';
if(!i)body='<div id="flash"></div><p class="lead">先遮住答案，试着说出这类题的第一步。想不起来时，展开提醒回到对应例题。</p>'+list();
if(i===1)body=[["时间延迟和频率搬移怎么分？","时间延迟只改变相位。信号乘复指数才会使频谱沿频率轴移动。",0,1,1,5],["级数系数和冲激权重差在哪里？","双边级数中余弦振幅平分到正负两侧。用角频率写傅里叶变换，还要把每侧系数乘 2π。",1,2,1,6],["零输入响应和零状态响应怎么分？","前者把输入清零，保留初始储能。后者从静止开始，保留外部输入。求系统函数时用后者。",0,5,2,5],["最高频率和采样频率用什么单位？","若频率轴用 Hz，谱副本的间距就是采样率。角频率轴用 rad/s，间距是采样率的 2π 倍。",3,3,3,6]].map(([h,p,c,u,d,v])=>'<section class="recap"><h3>'+h+'</h3><p>'+p+'</p>'+recall(c,u,'例题 A')+recall(d,v,'例题 B')+'</section>').join('');
if(i>=2&&i<=4){let [title,type,problem,steps,rubric]=mixed[i-2];body='<div class="focus"><b>'+type+'</b>　综合模拟题 · 10 分</div><p class="problem">'+problem+'</p><details class="tryit worked"><summary>做完后展开分步解析与自评标准</summary><ol>'+steps.map(a=>'<li>'+a+'</li>').join('')+'</ol>'+(i===2?plot():'')+'<p class="result"><b>自评　</b>'+rubric+'</p></details>'}
if(i===5)body='<p class="lead">用刚才的三道综合题，逐项核对自己的答题纸。</p>'+["秒和毫秒、Hz 和 rad/s 是否已经统一？","画时移图时，是否代入原来的拐点检查了方向？","双边谱有没有漏掉负频率？冲激权重有没有乘 2π？","单边拉普拉斯变换中是否代入了正确的初值？","采样频率与最高频率的两倍相比如何？低通的截止频率和增益都写了吗？"].map(t=>'<label style="display:block;padding:12px 0;border-bottom:1px dashed #bdccc1"><input type="checkbox"> '+t+'</label>').join('');
return '<span class="pill">复习 0'+(i+1)+'</span><h1>'+(i>=2&&i<=4?mixed[i-2][0]:units[i])+'</h1>'+body+'<div class="foot studyfoot"><button class="plain" onclick="outline()">题型速查</button><button class="btn read" onclick="markRead('+i+')"></button></div>'
}
function markRead(i){
 if(!read.includes(i))read.push(i);
 refreshRead();nav();go(i+1)
}
function refreshRead(){
 document.querySelectorAll('.read').forEach((button,i)=>{
  button.innerHTML=(read.includes(i)?'已学 · ':'学完了，')+(i===5?'去检测':'下一节')+icon('next')
 })
}

function nav(){let n=read.length;el('mprogress').textContent=(step<6?'第 '+(step+1)+' 节':'四章自测')+' · 已学 '+n+'/6';el('nav').innerHTML=`<div class="row small" style="margin:0 4px"><span>考前复习进度</span><span>${n} / 6</span></div><div class="progress"><div style="width:${100*n/6}%"></div></div><nav>`+units.map((a,i)=>`<button onclick="go(${i})" aria-current="${step===i?'location':'false'}" class="${step===i?'on':''}"><span class="num mono ${read.includes(i)||i===6&&complete?'won':''}">${read.includes(i)||i===6&&complete?icon('check'):i===6?icon('cup'):'0'+(i+1)}</span>${a}${i===step?icon('arrow'):''}</button>`).join('')+'</nav>';saveProgress()}
el('menu').onclick=()=>show('总复习 · 章节目录',el('nav').innerHTML);

function exam(){
 el('unit7').innerHTML=`<div class="row"><span class="pill">${icon('cup')} 四章自测</span><span id="answered" class="mono"></span></div><div id="bands" class="bands"></div><h2>独立试试这 7 道题</h2><div class="how">${icon('hand')}每题选一项，提交后就能看解析。全部提交后，在页尾查看成绩和错题。</div>${quiz.map((_,i)=>'<section class="question" id="q'+i+'"></section>').join('')}<div id="report" aria-live="polite"></div>`;
 quiz.forEach((_,i)=>question(i));stats()
}
function stats(){
 let n=quiz.filter((q,i)=>locked[i]&&results[i]===q[2]).length;
 el('answered').textContent='已交 '+locked.filter(Boolean).length+' / 7';
 el('bands').innerHTML=quiz.map((q,i)=>'<i class="'+(locked[i]?results[i]===q[2]?'good':'bad':'')+'"></i>').join('');
 if(!complete){el('report').innerHTML='<div class="foot"><span class="small">课程自测 · 非校内原题</span><button class="plain" onclick="jump(el(\'q\'+locked.indexOf(false)))">定位未交题 ↑</button></div>';return}
 el('report').innerHTML=`<div class="kicker">${icon('cup')}总复习 · 检测报告</div><div class="score">${n} / 7</div><h2>${n===7?'全部答对！':'还有 '+(7-n)+' 个知识点值得再练一次'}</h2><p class="small">这里仅统计四章自测，三道综合题请按解析自行评分。</p>
 ${quiz.map((q,i)=>`<div class="review row"><b style="color:${results[i]===q[2]?green:'#ac4e34'}">${results[i]===q[2]?'✓':'✗'}　${chapters[q[4]][0]}</b>${recall(q[4],q[5],"回看例题")}</div>`).join('')}
 <div class="foot"><button class="btn" onclick="go(0)">回到第一节</button><button class="btn primary" onclick="restart()">重新检测</button></div>`
}
function restart(){results=[];locked.fill(false);complete=false;exam();nav();go(6)}

el('stage').innerHTML=units.map((name,i)=>(i?`<button class="connector" onclick="go(${i})">${icon('next')}${i===6?'四章自测':'第 0'+(i+1)+' 节 · '+name}</button>`:'')+`<article tabindex="-1" id="unit${i+1}" aria-label="${name}" class="card"></article>`).join('');
const sections=Array.from(document.querySelectorAll('#stage article'));
sections.slice(0,6).forEach((section,i)=>section.innerHTML=reviewCard(i));cards();
refreshRead();

function go(i){el('modal').close();jump(sections[i])}
function followReading(){
 let index=0;
 for(let i=1;i<sections.length;i++){
  if(sections[i].getBoundingClientRect().top>innerHeight*.36)break;
  index=i
 }
 if(step!==index){step=index;nav()}
}
exam();nav();followReading();

if(/^#unit[1-7]$/.test(location.hash))requestAnimationFrame(()=>document.querySelector(location.hash).scrollIntoView());
