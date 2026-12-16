const el=id=>document.getElementById(id), ink='#192f37', gold='#ffda55', blue='#62bbfb', red='#ff9983',green='#087964';
const paths={book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',next:'M4 12H20M13 5L20 12L13 19',arrow:'M9 5L16 12L9 19',hint:'M9 18H15M10 22H14M9 15C9 13 5 12 5 8A7 7 0 0 1 19 8C19 12 15 13 15 15Z',again:'M4 10A8.5 8.5 0 1 1 5 17M4 4V10H10',hand:'M7 12V4A2 2 0 1 1 11 4V10V8Q13 6 15 9Q17 8 18 11Q22 10 21 15L20 19Q19 22 16 22H10L3 14Q2 10 5 11L7 13Z',check:'M4 12L10 18L21 6',off:'M3 9H7L13 4V20L7 15H3ZM17 10L22 15M22 10L17 15',on:'M3 9H7L13 4V20L7 15H3ZM16 9Q19 12 16 15M19 5Q25 12 19 19',cup:'M6 3H18V9A6 6 0 0 1 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V20M7 21H17'};
const icon=n=>'<svg aria-hidden="true" class="icon '+n+'" viewBox="0 0 24 24"><path d="'+paths[n]+'"/></svg>';
const challenge=new URLSearchParams(location.search).get('mode')==='challenge';
const modeQuery=challenge?'?mode=challenge':'?mode=all';
document.body.classList.toggle('gated',challenge);
paths.lock='M5 10H19V21H5ZM8 10V7A4 4 0 0 1 16 7V10M12 14V17';
el('switchline').innerHTML='<div class="modes" role="group" aria-label="学习模式">'+['challenge','all'].map((mode,i)=>'<a href="?mode='+mode+'" '+(challenge===(i===0)?'aria-current="page"':'')+'>'+icon(i?'book':'cup')+(i?'全部展示':'闯关模式')+'</a>').join('')+'</div><button id="resume" hidden></button>';
document.querySelectorAll('.course a,.pager a').forEach(a=>{a.href=a.getAttribute('href')+modeQuery});
document.querySelector('.course [aria-current]')?.scrollIntoView({block:'nearest', inline:'center'});
document.title=(challenge?'闯关 · ':'全部展示 · ')+document.title;
const sv=(s,w=720,h=286,label='互动图解')=>`<svg class="board" viewBox="0 0 ${w} ${h}" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" fill="${ink}">${s}</svg>`;
const path=(d,f='none',s=ink,w=3,ext='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${ext}/>`,rect=(x,y,w,h,r,f,s=ink,sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}"/>`,circ=(x,y,r,f,s=ink,w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`,txt=(x,y,t,size=21,c=ink,weight=750)=>`<text x="${x}" y="${y}" fill="${c}" font-weight="${weight}" font-size="${size}" text-anchor="middle">${t}</text>`,g=(x,y,s,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})">${s}</g>`;
// 章首插图和粒子使用同一套图形
function face(x,y,r,c,s='−',smile=true){
 return g(x,y,circ(0,3,29,'#192f37')+circ(0,0,29,c)+path('M-19 -12 Q-14 -21 -4 -22','none','#ffffffaa',5)+circ(-10,-1,3.2,ink,ink,1)+circ(10,-1,3.2,ink,ink,1)+path(smile?'M-5 6 Q0 13 5 6':'M-5 9 Q0 3 5 9','none',ink,2.7)+circ(21,-21,12,'#fffef7',ink,2.3)+txt(21,-14,s,21),r/30)
}
function robot(){
return path('M-26 20Q-53 23 -56 35M26 20Q46 27 61 1','none',ink,9)+circ(-56,37,9,gold)+circ(61,0,9,gold)+rect(-29,9,58,42,14,gold)+path('M0 -32V-50')+circ(0,-51,7,red)+rect(-51,-21,102,29,10,'#f5b73e')+rect(-43,-35,86,59,19,'#fffef6')+rect(-34,-25,68,39,15,ink)+rect(-21,-15,7,13,3,'#8cf6dc','none')+rect(14,-15,7,13,3,'#8cf6dc','none')+path('M-6 2Q0 9 6 2','none','#8cf6dc',3)+path('M4 28L-7 39H0L-3 48L8 36H1Z',ink,ink,1)+rect(-30,46,21,10,5,ink)+rect(9,46,21,10,5,ink)
}
const star=(x,y,r=1)=>g(x,y,path('M0 -12Q2 -2 11 0Q2 2 0 12Q-2 2 -11 0Q-2 -2 0 -12Z',gold,ink,2),r);
el('cover').innerHTML=sv(path('M-10 110H47L70 87H192L222 117H300M-10 124H49L74 100H178L223 138H300M213 0V23L237 46H295M-6 64H48','none','#63bcab',2)+[circ(48,64,5,'#fff','#63bcab',2),circ(213,23,4,'#fff','#63bcab',2)].join('')+'<ellipse cx="144" cy="139" rx="94" ry="8" fill="#70c7b3"/>'+star(92,66,.85)+star(241,75,.73)+star(182,24,.75)+g(142,86,'<g class="float">'+robot()+'</g>',.91)+face(51,105,23,blue)+face(232,111,21,red,'+')+path('M251 9L224 34H239L231 53L262 23H246Z',gold,ink,2.5),280,155,'学习机器人')+'<span class="ch">'+document.body.dataset.label+'</span>';
function hands(title,content,reset="resetHands()"){
 return '<section class="hands"><div class="introline"><b>'+icon('hand')+'动手试试</b><span>'+title+'</span><button type="button" onclick="'+reset+'">重来 ↻</button></div>'+content+'</section>'
}
const progressKey=document.body.dataset.subject+':'+document.body.dataset.label+modeQuery;
let step=0, done=[],read=[],results=[],locked=Array(document.body.classList.contains("revision")?7:6).fill(false),complete=false,aud,enabled=false;
try{let save=JSON.parse(localStorage.getItem(progressKey));if(save){read=save.read??[];done=save.done;results=save.results;complete=save.complete;locked=locked.map((_,i)=>save.locked?.[i]??(i<save.cur||(i===save.cur&&!!save.submitted)));complete=locked.every(Boolean)}}catch{}
function saveProgress(){try{localStorage.setItem(progressKey,JSON.stringify({read,done,results,locked,complete}))}catch{}}
function tone(win=false){if(!enabled||!window.AudioContext)return;aud??=new AudioContext();(win?[523,659,784]:[440]).forEach((hz,i)=>{let o=aud.createOscillator(),v=aud.createGain(),t=aud.currentTime+i*.095;o.frequency.value=hz;o.connect(v).connect(aud.destination);v.gain.setValueAtTime(.045,t);v.gain.exponentialRampToValueAtTime(.0001,t+.22);o.start(t);o.stop(t+.23)})}
function yay(){tone(true);for(let i=0;i<25;i++){let a=document.createElement('i');a.className='spark';a.style.cssText='left:'+Math.random()*100+'%;background:'+[blue,red,green,gold][i%4]+';animation-delay:'+Math.random()*.35+'s';document.body.append(a);setTimeout(()=>a.remove(),1800)}}
function show(title,content){el('mt').textContent=title;el('body').innerHTML=content;el('modal').showModal();el('modal').scrollTop=0}
// 只有按下和点击都在遮罩上才关闭，避免拖选讲义内容时误关。
{
 const dialog=el('modal');
 let startedOutside=false;
 function onBackdrop(event){
  if(event.target!==dialog)return false;
  const rect=dialog.getBoundingClientRect();
  return event.clientX<rect.left || event.clientX>=rect.right || event.clientY<rect.top || event.clientY>=rect.bottom;
 }
 dialog.addEventListener('pointerdown',event=>{startedOutside=onBackdrop(event)});
 dialog.addEventListener('click',event=>{
  if(startedOutside && onBackdrop(event))dialog.close();
  startedOutside=false;
 });
}
el('sound').innerHTML=icon('off');el('sound').onclick=()=>{enabled=!enabled;el('sound').innerHTML=icon(enabled?'on':'off');el('sound').setAttribute('aria-label',enabled?'关闭音效':'开启音效');tone()};
el('book').innerHTML=icon('book')+'复习手册';
function question(i){
 const q=quiz[i],v=results[i],lock=locked[i],ok=v===q[2];
 el('q'+i).innerHTML=`<div class="kicker">第 0${i+1} 题</div><h3>${q[0]}</h3>
 <div class="ans">${q[1].map((s,j)=>`<button class="opt ${lock?j===q[2]?'correct':v===j?'wrong':'':v===j?'sel':''}" aria-pressed="${v===j}" onclick="pick(${i},${j})" ${lock?'disabled':''}>${'ABC'[j]}　${s}</button>`).join('')}</div>
 ${lock?`<div role="status" class="feedback ${ok?'ok':'err'}">${ok?'答对了！':'正确选项是 '+ 'ABC'[q[2]]+'。'}${q[3]}</div>`:`<div class="foot"><span class="small">按首次提交计分</span><button class="btn primary" onclick="submitAnswer(${i})" ${v==null?'disabled':''}>提交答案 ${icon('check')}</button></div>`}`
}
function pick(i,v){
 if(locked[i])return;
 results[i]=v;
 const row=el('q'+i);
 row.querySelectorAll('.opt').forEach((b,j)=>{b.classList.toggle('sel',v===j);b.setAttribute('aria-pressed',String(v===j))});
 row.querySelector('.primary').disabled=false;tone();saveProgress()
}
function submitAnswer(i){
 if(locked[i]||results[i]==null)return;
 locked[i]=true;complete=locked.every(Boolean);
 question(i);stats();nav();
 if(complete)yay();else tone(results[i]===quiz[i][2]);
 el('q'+i).querySelector('.feedback').scrollIntoView({block:'nearest'})
}
function jump(target){
 target.focus({preventScroll:true});
 target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})
}
let pending=false;
function scheduleReading(){
 if(pending)return;
 pending=true;
 // 章节导航可能在讲义或复习脚本载入之前触发滚动。
 requestAnimationFrame(()=>{pending=false;if(typeof followReading==='function')followReading()})
}
window.addEventListener('scroll',scheduleReading,{passive:true});
window.addEventListener('resize',scheduleReading);
window.addEventListener('load',()=>new ResizeObserver(scheduleReading).observe(el('stage')));
