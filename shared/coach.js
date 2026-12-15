// 大题只记录阅读进度，章末选做题不进入成绩。
function guideExample(i){
 const t=topics[i], a=t.guide;
 if(!a)return '';
 return `<section class="worked guided" id="practice${i}" tabindex="-1">
 <div class="tagrow"><h3>大题带练 · ${t.name}</h3><small>模拟题 · 看懂即可过关</small></div>
 <p class="problem">${a.problem}</p>${a.diagram||''}
 <h4>跟着写一遍</h4><ol>${a.steps.map(s=>'<li>'+s+'</li>').join('')}</ol>
 <div class="paper"><b>考场写法</b><div>${a.paper}</div></div>
 <p class="trap"><b>易错点　</b>${a.trap}</p>
 <div class="understood"><span>${read.includes(i)?'已学过，可随时回看':'看完步骤即可继续'}</span><button class="btn primary acknowledge" onclick="acceptGuide(${i})">我看懂了，${i===5?'去章末检测':'下一节'} ${icon('next')}</button></div></section>`
}
function acceptGuide(i){
 if(!openAt(i)||!topics[i]?.guide)return;
 if(!read.includes(i)){
  read.push(i);
  el('practice'+i).querySelector('.understood span').textContent='已学过，可随时回看';
  reveal();nav();refreshRead();
  sections[i+1].classList.add('unfold');
  if(challenge&&i===5)yay();else tone(true)
 }
 go(i+1)
}
function bonusProblems(){
 const items=topics.filter(t=>t.guide?.bonus);
 if(!items.length)return '';
 return '<section class="bonus"><h3>大题选练 · 不计分</h3><p>可以先在纸上试一试，也可以直接看步骤或跳过。</p>'+items.map(t=>{
 const [q,...steps]=t.guide.bonus;
 return '<p class="problem">'+q+'</p><details class="worked"><summary>展开分步解答</summary><ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol></details>'
 }).join('')+'</section>'
}

function applyGuides(){
 const [index,a,others]=chapterGuides[typeof chapter==='undefined'?0:chapter-1];
 const t=topics[index];
 a.bonus=[t.problem,...t.steps,t.answer];
 t.guide=a;
 for(const k of others){
  const v=topics[k];
  v.guide={problem:v.problem,steps:[v.clue,...v.steps],paper:v.steps.join('\n')+'\n'+v.answer,trap:v.trap}
 }
 for(const v of topics)if(v.guide){
  v.types=['大题带练'];
  if(!v.clue)v.clue=v.guide.steps[0];
 }
}
function guideFocus(t){
 return '<p>'+t.ask+'</p><p><b>审题要点　</b>'+t.clue+'</p>'
}
