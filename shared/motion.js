// 每个实验只更新自己的画布，不改原课程的进度和评分。
(() => {
const lessons = [
 [
  "calculus/2/6",
  "tangent",
  "走到哪里，坡度变成零？",
  "横坐标 x",
  "-2",
  "2",
  "0.05",
  "-1.5",
  "沿着 y=x² 移动黄点。看切线从向下倾斜变到水平，再向上倾斜。",
  "曲线换成 y=x²+5，在 x=−1 处的斜率是多少？",
  "−2",
  "3",
  "整条曲线上移 5，坡度不变。求导得到 2x，代入 −1 得 −2。",
  "physics/1/2"
 ],
 [
  "calculus/5/3",
  "area",
  "多走一小段，面积多了多少？",
  "积分上限 x",
  "0",
  "3",
  "0.05",
  "1.5",
  "青色是直线 y=2x 下的累计面积。黄色竖线是当前高度，观察它和面积增长速度的关系。",
  "上限从 2 增加到 2.1，面积增加多少？",
  "0.41",
  "0.1",
  "三角形面积为底×高÷2=x²。新增面积是 2.1²−2²=0.41，除以 0.1 得平均变化率 4.1。",
  "physics/1/3"
 ],
 [
  "calculus/5/1",
  "sum",
  "左右两种估法，能夹住答案吗？",
  "等分数 n",
  "1",
  "80",
  "1",
  "5",
  "对 y=x²，青色取每格左端，黄色补到右端。曲线一直上升，所以真实面积夹在两种估计之间。",
  "分成 10 格时，两种估计相差多少？",
  "0.1",
  "0.01",
  "每格宽 1/n。两组高度相减，中间项抵消，只剩 1²−0²，所以面积差是 1/n。",
  "calculus/5/3"
 ],
 [
  "calculus2/1/5",
  "slope",
  "同一座山，朝哪边走最陡？",
  "行进方向 θ（度）",
  "0",
  "360",
  "1",
  "60",
  "等高线越往右上越高。青箭头是坡面 z=x+y 的最陡上坡方向，黄箭头是你的单位步长。",
  "沿 135° 方向，海拔怎样变化？",
  "保持不变",
  "上升最快",
  "向左和向上的分量大小相等，代入 Δz=Δx+Δy 恰好抵消。沿等高线走，方向导数为零。",
  "linear/4/4"
 ],
 [
  "calculus2/3/3",
  "slice",
  "横切一刀，积分上下限怎么换？",
  "横切高度 y",
  "0",
  "1",
  "0.01",
  "0.4",
  "青色区域夹在 y=x² 和 y=x 之间，0≤x≤1。固定高度，沿黄线从左往右读两个交点。",
  "当 y=0.25 时，x 从哪里走到哪里？",
  "0.25 到 0.5",
  "0.0625 到 0.25",
  "直线给 x=y，抛物线给 x=√y。先对 x 积分时，内层从 y 到 √y，外层 y 从 0 到 1。",
  "calculus/5/1"
 ],
 [
  "calculus2/2/2",
  "work",
  "拉行李箱，哪部分力真正在做功？",
  "拉力夹角 θ（度）",
  "0",
  "180",
  "1",
  "45",
  "位移向右 2 米，拉力大小 10 牛。把黄色拉力投到水平线上，看带符号的投影。",
  "拉力与位移夹角 120°，做功多少？",
  "−10 焦",
  "10 焦",
  "cos 120°=−1/2。沿位移方向的力为 −5 牛，乘 2 米得 −10 焦。",
  "linear/4/4"
 ],
 [
  "linear/1/1",
  "matrix",
  "一张方格纸，怎么被压成一条线？",
  "矩阵右下角 d",
  "-1",
  "1",
  "0.02",
  "0.8",
  "固定两列为 (1,0) 和 (1,d)。拖到 d=0，观察单位方格的面积和两支箭头，再越过零点。",
  "d=−0.5 时，黄色方格面积是多少？",
  "0.5",
  "−0.5",
  "行列式为 1×d−1×0=d。负号说明方向翻转，几何面积取绝对值。d=0 时两列重合，秩降为 1。",
  "linear/5/3"
 ],
 [
  "linear/4/4",
  "dot",
  "两支箭头什么时候互不贡献？",
  "夹角 θ（度）",
  "0",
  "180",
  "1",
  "65",
  "青箭头沿正横轴，两个向量长度均为 1。黄箭头末端向横轴作垂线，投影就是这两个向量的内积。",
  "两个非零向量内积为 0，夹角是多少？",
  "90°",
  "180°",
  "内积等于两长度之积乘夹角余弦。长度都不为零，只能是 cos θ=0。",
  "calculus2/2/2"
 ],
 [
  "linear/5/3",
  "eigen",
  "拉伸网格后，哪根箭头没偏转？",
  "原向量方向 θ（度）",
  "0",
  "180",
  "1",
  "40",
  "青色是原向量，黄色是横向拉长两倍后的结果。找找哪些角度下，两支箭头仍在同一条直线上。",
  "原向量竖直向上，对应的特征值是多少？",
  "1",
  "2",
  "矩阵 diag(2,1) 把 (0,1) 变成 (0,1)，竖直方向的倍数为 1。水平方向才是 2。",
  "linear/1/1"
 ],
 [
  "physics/1/2",
  "speed",
  "车掉头时，速度和加速度都归零吗？",
  "时间 t（秒）",
  "0",
  "4",
  "0.05",
  "1",
  "小车位置 s=(t−2)² 米。看黄点在位置图上的切线，下面的小车同步移动。",
  "第 2 秒，车的加速度是多少？",
  "2 米/秒²",
  "0",
  "位置求导得 v=2(t−2)，再求导得 a=2。掉头瞬间速度为 0，加速度仍朝正方向。",
  "calculus/2/6"
 ],
 [
  "physics/1/3",
  "distance",
  "走回原地，路程也清零吗？",
  "时间 t（秒）",
  "0",
  "4",
  "0.05",
  "3",
  "速度 v=2t−4。横轴下方的橙色面积记负，轴上方的青色面积记正。看位移和路程如何变化。",
  "第 4 秒回到原地，共走了几米？",
  "8 米",
  "0 米",
  "前两秒的三角形面积为 2×4÷2=4，后两秒也是 4。位移 −4+4=0，路程 4+4=8 米。",
  "calculus/5/3"
 ],
 [
  "physics/1/4",
  "throw",
  "往前扔得快，球会晚落地吗？",
  "水平初速度（米/秒）",
  "0",
  "12",
  "0.2",
  "7",
  "从 20 米高处平抛，忽略空气阻力，取 g=10 米/秒²。每隔半秒标一个点，对照左侧自由落体的高度。",
  "初速度变成 10 米/秒，落点离起点水平多远？",
  "20 米",
  "10 米",
  "竖直方向 20=5t²，取正根 t=2 秒。水平方向匀速，距离为 10×2=20 米。",
  "physics/1/2"
 ]
];
const names={calculus:'高数上',calculus2:'高数下',linear:'线代',physics:'大物'};
const num=n=>+n.toFixed(3);
function draw(canvas,type,v){
 const ctx=canvas.getContext('2d');
 ctx.setTransform(2,0,0,2,0,0);
 ctx.clearRect(0,0,420,230);
 const aqua='#57e7ca',gold='#ffda66',axis='#849fb3',orange='#ff927f';
 function path(points,color,width=2,fill=''){
   ctx.beginPath();
   points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
   if(fill){ctx.fillStyle=fill;ctx.fill()}
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
 }
 function dot([x,y],c=gold,r=5){
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();
 }
 function text(x,y,s,c='#e2f3ff'){
   ctx.font='15px system-ui';ctx.fillStyle=c;ctx.fillText(s,x,y);
 }
 function arrow([x,y],[a,b],c,w=3){
   const t=Math.atan2(b-y,a-x);
   path([[x,y],[a,b]],c,w);
   path([t-.48,t,t+.48].map((j,i)=>i===1?[a,b]:[a-11*Math.cos(j),b-11*Math.sin(j)]),c,w);
 }
 const samples=(f,n=100)=>Array.from({length:n+1},(_,i)=>f(i/n));
 for(let k=0;k<420;k+=26){
   path([[k,0],[k,230]],'#203c50',1);path([[0,k],[420,k]],'#203c50',1);
 }
 const t=v*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
 if(type==='matrix'){
   const P=(a,b)=>[132+83*(a+b),115-83*b*v];
   for(let k=-3;k<=3;k++){
     path([P(k,-3),P(k,3)],'#487888',1);
     path([P(-3,k),P(3,k)],'#487888',1);
   }
   path([P(0,0),P(1,0),P(1,1),P(0,1),P(0,0)],gold,2,'#ffda6638');
   arrow(P(0,0),P(1,0),aqua,6);arrow(P(0,0),P(0,1),gold);
   dot(P(0,0),'white',4);text(14,22,'A = [[1, 1], [0, '+v+']]');
   return 'det A = '+v+'　面积 '+Math.abs(v)+'　秩 '+(v===0?'1 · 两列重合':'2');
 }
 if(['work','dot','eigen','slope'].includes(type)){
   const eigen=type==='eigen',hill=type==='slope',r=eigen?87:90;
   const O=[210,hill||eigen?116:160],P=(x,y)=>[210+r*x,O[1]-r*y];
   if(hill)for(let i=-7;i<=7;i++)path([P(-3,3+i*.45),P(3,-3+i*.45)],'#397083',1.5);
   path([P(-2,0),P(2,0)],axis);path([P(0,-2),P(0,2)],axis);
   if(eigen){
     path(samples(a=>P(Math.cos(a*Math.PI),Math.sin(a*Math.PI))),aqua,1);
     path(samples(a=>P(2*Math.cos(a*Math.PI),Math.sin(a*Math.PI))),gold,1);
     arrow(O,P(2*c,s),gold,5);arrow(O,P(c,s),aqua);
     return '原向量 ('+num(c)+', '+num(s)+') → ('+num(2*c)+', '+num(s)+')'+(v%90===0?' · 同一直线':'');
   }
   if(hill)arrow(O,P(.71,.71),aqua,6);
   else{
     arrow(O,P(1,0),aqua,6);
     ctx.setLineDash([4,4]);path([P(c,s),P(c,0)],gold);ctx.setLineDash([]);
     path([O,P(c,0)],gold,3);dot(P(c,0));text(14,204,'水平投影 '+num(c*(type==='work'?10:1)));
   }
   arrow(O,P(c,s),gold);dot(O,'white',3);
   return hill?'方向导数 = cos θ + sin θ = '+num(c+s):type==='work'?'功 = 10 × 2 × cos θ = '+num(20*c)+' 焦':'内积 = cos θ = '+num(c);
 }
 if(type==='throw'){
   const P=(u,a)=>[38+14*u*a,30+42*a*a];
   path([[28,198],[400,198]],axis);path([[38,30],[38,198]],axis);
   path(samples(a=>P(v,2*a)),gold);
   for(let i=0;i<=4;i++){
     path([P(0,i/2),P(v,i/2)],axis,1);dot(P(0,i/2),aqua,7);dot(P(v,i/2));
   }
   text(49,22,'0 秒');text(48,220,'2 秒');text(270,27,'每点间隔 0.5 秒');
   return '落地用时 2 秒　水平距离 '+num(2*v)+' 米';
 }
 const dist=type==='distance',speed=type==='speed';
 const P=(x,y)=>[40+332*x,dist?111-84*y: (speed?162:196)-(speed?132:166)*y];
 path([P(0,0),P(1.05,0)],axis);path([P(0,dist?-1:0),P(0,1.08)],axis);
 if(type==='sum'||type==='area'||type==='slice'){
   const area=type==='area',slice=type==='slice';
   if(area)path([P(0,0),P(v/3,v/3),P(v/3,0)],aqua,2,'#57e7ca55');
   if(type==='sum')for(let i=0;i<v;i++){
     const a=i/v,b=(i+1)/v;
     for(const [h,color] of [[b*b,gold],[a*a,aqua]])
       path([P(a,0),P(a,h),P(b,h),P(b,0)],color,1,color+'55');
   }
   path(samples(x=>P(x,area?x:x*x)),aqua,3,slice?'#57e7ca44':'');
   text(37,217,'0');text(368,217,area?'3':'1');text(13,34,area?'6':'1');
   if(slice){
     path([P(0,0),P(1,1)],aqua);
     const a=P(v,v),b=P(Math.sqrt(v),v);
     path([a,b],gold,5);dot(a);dot(b);
     return 'x 从 '+v+' 到 '+num(Math.sqrt(v))+'　宽 '+num(Math.sqrt(v)-v);
   }
   if(area){
     path([P(v/3,0),P(v/3,v/3)],gold,4);dot(P(v/3,v/3));
     return '面积 '+num(v*v)+'　当前高度 2x = '+num(2*v);
   }
   const low=(v-1)*(2*v-1)/(6*v*v);
   return '左端 '+num(low)+' < 1/3 < 右端 '+num(low+1/v);
 }
 if(dist){
   const u=v/4;
   const q=x=>P(x,2*x-1);
   path([q(0),q(1)],'white');
   for(const [a,b,color] of [[0,Math.min(u,.5),orange],[.5,u,aqua]])
     if(b>a)path([P(a,0),q(a),q(b),P(b,0)],color,2,color+'66');
   dot(q(u));text(201,136,'2');text(370,136,'4 s');text(8,32,'4');text(5,197,'−4');
   const d=v*v-4*v;
   return '位移 '+num(d)+' 米　路程 '+num(v<=2?-d:8+d)+' 米';
 }
 const z=speed?v-2:v,F=x=>P((x+2)/4,x*x/4);
 path(samples(a=>F(a*4-2)),aqua,3);
 path([-.72,.72].map(h=>P((z+2+h)/4,(z*z+2*z*h)/4)),gold,3);dot(F(z));
 text(28,speed?182:219,speed?'0':'−2');text(206,speed?182:219,speed?'2':'0');text(368,speed?182:219,speed?'4 s':'2');
 if(speed){
   const x=40+83*z*z;
   path([[26,213],[396,213]],axis);ctx.fillStyle=gold;ctx.fillRect(x-14,194,28,14);
   dot([x-8,209],aqua,4);dot([x+8,209],aqua,4);
   return '位置 '+num(z*z)+' 米　速度 '+num(2*z)+' 米/秒';
 }
 return '切点 ('+z+', '+num(z*z)+')　斜率 2x = '+num(2*z);
}
for(const [idx,row] of lessons.entries()){
 const [key,type,title,label,min,max,stepSize,start,hint,question,right,wrong,reason,target]=row;
 const [subject,ch,unit]=key.split('/');
 if(subject!==document.body.dataset.subject||ch!==document.querySelector('[data-tutorial]').dataset.tutorial)continue;
 const [dest,page,id]=target.split('/');
 const link='../'+dest+'/'+(page==='1'?'index':'chapter'+page)+'.html?mode=all#unit'+id;
 const panel=document.createElement('section');
 panel.className='motion-note';
 panel.innerHTML=`<div class="motion-head"><b>动态演示</b><button class="expand">放大</button></div>
 <h3>${title}</h3><p>${hint}</p>
 <canvas width="840" height="460" aria-label="${title}"></canvas>
 <output></output>
 <label>${label} <strong></strong><input type="range" min="${min}" max="${max}" step="${stepSize}" value="${start}"></label>
 <div class="motion-controls"><button>▶ 播放</button><button>重置</button></div>
 <div class="motion-test"><b>换个条件</b>　${question}<div></div><p role="status"></p></div>
 <a href="${link}">${names[dest]} · ${lessons.find(r=>r[0]===target)[2]} ↗</a>`;
 document.querySelector('#unit'+unit+' .lead').after(panel);
 const slider=panel.querySelector('input'),canvas=panel.querySelector('canvas');
 const [play,reset]=panel.querySelectorAll('.motion-controls button');
 const expand=panel.querySelector('.expand');
 let frame=0,paused=false;
 function paint(){
   panel.querySelector('strong').textContent=slider.value;
   panel.querySelector('output').textContent=draw(canvas,type,+slider.value);
 }
 function stop(){
   cancelAnimationFrame(frame);frame=0;paused=false;play.textContent='▶ 播放';
 }
 play.onclick=()=>{
   if(frame){stop();paused=true;play.textContent='▶ 继续';return}
   const from=paused?+slider.value:+min;
   const begin=performance.now();
   play.textContent='Ⅱ 暂停';
   function animate(now){
     const elapsed=Math.max(0,now-begin);
     // 在降维的一刻停留一秒，便于看清秩的变化。
     const crossing=-from*8000/(max-min);
     const time=type==='matrix'&&from<0&&elapsed>=crossing?Math.max(crossing,elapsed-1000):elapsed;
     const value=Math.min(+max,from+(max-min)*time/8000);
     slider.value=value;paint();
     if(value<max)frame=requestAnimationFrame(animate);
     else stop();
   }
   frame=requestAnimationFrame(animate);
 };
 reset.onclick=()=>{stop();slider.value=start;paint()};
 slider.oninput=()=>{stop();paint()};
 expand.onclick=()=>{
   if(document.fullscreenElement)document.exitFullscreen();
   else panel.requestFullscreen().catch(()=>{expand.textContent='浏览器未允许全屏'});
 };
 expand.hidden=!document.fullscreenEnabled;
 document.addEventListener('fullscreenchange',()=>{expand.textContent=document.fullscreenElement===panel?'退出全屏':'放大'});
 const choices=panel.querySelector('.motion-test div');
 for(const answer of (idx%2?[wrong,right]:[right,wrong])){
   const button=document.createElement('button');
   button.textContent=answer;
   button.onclick=()=>{
     for(const other of choices.children)other.setAttribute('aria-pressed',String(other===button));
     choices.nextElementSibling.textContent=(answer===right?'答对了。':'再算一次。')+reason;
   };
   choices.append(button);
 }
 paint();
}
})();
