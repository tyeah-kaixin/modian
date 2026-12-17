(()=>{
const catalog=[
  "linear/2/1|矩阵自由变换|拖动两个基向量或调整矩阵元素。播放时从单位阵过渡到目标矩阵，观察黄色小屋和网格一起变形。|变换进度 %:0:100:1:100,a:-2:2:0.1:1,b:-2:2:0.1:1,c:-2:2:0.1:0,d:-2:2:0.1:1|怎样把小屋压成一条线？|让两列相同且不全为零，例如 a=b=1、c=d=0。此时 ad−bc=0，秩为 1，无法唯一还原。",
  "calculus/5/6|旋转体切片|把 y=√x 与横轴在 0 到 1 之间围出的区域绕横轴转一圈。移动金色切片，比较半径和面积。|旋转角 °:0:360:1:278,切片位置 x:0:1:0.01:0.65,视角 °:-55:55:1:24|整个立体的体积是多少？|切片半径为 √x，整圆面积为 πx。把 πx 从 0 积到 1，得到 π/2。半径随 x 变化，不能直接套圆柱体积。",
  "physics/7/5|磁铁穿过线圈|沿水平方向拖动磁铁，试试快推、停住和反向拉回。下图是每匝磁通量随位置的示意曲线，表针显示感应电动势。|位置 cm:-12:12:0.1:-7,匝数:10:100:10:50,磁极:-1:1:2:1|磁铁停在线圈中心，指针指向哪儿？|中心处磁通量的绝对值最大。停住时磁通量不再变化，所以电动势为 0。这里按理想开路、轴向偶极近似演示，表针有限幅。",
  "physics/8/2|双缝干涉|两束同相光在右侧相遇。观察右边放大的屏幕，改变缝距或波长，比较中央两侧亮纹的距离。|相位 °:0:360:1:40,缝距 mm:0.3:1.5:0.05:0.65,波长 nm:400:700:10:540|缝距翻倍，条纹间距怎样变？|屏距固定为 2 m，近轴条件下 Δx=λL/d，缝距翻倍，间距减半。左侧波面示意未按实际比例绘制，右侧按理想窄缝计算。",
  "calculus/2/5|泰勒展开逼近|用 0 附近的导数来拼出 sin x。青色是真值，黄色是多项式。增加次数，再移动观察点，看看哪里先贴合。|最高次数:1:15:2:3,观察点 x:-4:4:0.1:2.5|三次近似在 x=1 时是多少？|sin x 的前三阶近似是 x−x³/6。代入 1 得 5/6，约为 0.83333。离展开中心较远时，同一次数的误差可能更大。",
  "calculus2/3/1|二重积分积木|在单位正方形上，用小柱子填满曲面 z=1−(x²+y²)/2 下方。每格取中心高度，调整网格和视角。|每边格数:1:18:1:5,视角 °:0:360:1:38|每边分成 2 格，为什么要乘 1/4？|每根柱子的底面积为 (1/2)²。四个中心高度之和为 2.75，近似体积为 0.6875。精确积分为 1−1/6−1/6=2/3。",
  "physics/6/2|电场线编辑器|拖动两个电荷，或调整下方坐标和电量。箭头指向正试探电荷受力的方向，曲线从正电荷出发或终止于负电荷。|水平间距:60:300:1:168,左电量:-2:2:1:1,右电量:-2:2:1:-1,左高度:40:210:1:125,右高度:40:210:1:125|怎样让连线中点的电场为零？|把两个电荷调成同号等量。中点到两边一样远，两份场强大小相等、方向相反。线条用于示意方向，条数不代表电通量。",
  "linear/3/2|高斯消元全过程|从方程组 x+y=3、2x+3y=8 出发。拖到下一步，黄色标出刚改过的行。右侧竖线后是等号右边的数。|步骤:0:3:1:0|为什么消元要连等号右边一起算？|第二行减去第一行的两倍，右边也要做 8−2×3=2，得到 y=2。代回第一行得到 x=1。检验 2×1+3×2=8。",
  "physics/2/2|小车碰撞|左车以 2 m/s 向右，右车静止。改变质量和恢复系数，播放碰撞过程。这里忽略摩擦，两车只沿直线运动。|时间 s:0:3:0.01:1.5,左车 kg:1:4:0.5:2,右车 kg:1:4:0.5:2,恢复系数:0:1:0.05:1|两车等重，怎样让它们碰后一起走？|恢复系数调到 0，碰后相对速度为 0。由动量守恒，2m=(m+m)v，所以共同速度为 1 m/s。动能减少了一半。",
  "calculus2/3/4|极坐标面积元|把相同的小角度和厚度移向外圈。比较黄色小块与内圈小块的弧长，看看面积里为什么要乘 r。|内半径 r:0.2:2.6:0.05:1.6,角宽 °:5:60:1:25,厚度 Δr:0.05:0.4:0.05:0.2|为什么不能只算 Δr×Δθ？|外圈的弧更长。环扇面积为 [(r+Δr)²−r²]Δθ/2，角度用弧度。忽略二阶小量后得到 r dr dθ。"
].map(s=>s.split('|'));
const names={linear:'线代',calculus:'高数上',calculus2:'高数下',physics:'大物'};
const {sin,cos,sqrt,abs,PI,hypot}=Math,rad=PI/180,round=n=>+n.toFixed(4);
const seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n,i));
function mount(host,id){
 const [key,title,intro,spec,question,answer]=catalog[id];
 const fields=spec.split(',').map(item=>item.split(':'));
 const box=document.createElement('section');
 box.className='xp';
 box.innerHTML=`<div class="xp-top"><b>${names[key.split('/')[0]]}　/　互动实验</b><button class="big">全屏</button></div>
 <h3>${title}</h3><p>${intro}</p>
 <canvas width="1000" height="520" aria-label="${title}"></canvas><output></output>
 <div class="xp-fields">${fields.map(([txt,min,max,step,value])=>`<label>${txt}<b></b><input type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`).join('')}</div>
 <div class="xp-bar"><button>▶ 播放</button><button>重置</button></div>
 <details><summary>${question}</summary><p>${answer}</p></details>`;
 host.after(box);
 const canvas=box.querySelector('canvas'),ctx=canvas.getContext('2d');
 const sliders=[...box.querySelectorAll('input')],main=sliders[0];
 const [big,play,reset]=box.querySelectorAll('button');
 const aqua='#5eebd1',gold='#ffdb77',coral='#ff8979',white='#ecf6ff',gray='#64869e';
 ctx.scale(2,2);
 function line(pts,color=gray,w=1,fill=''){
   ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
   if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
   ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke();
 }
 function dot(x,y,r,color){ctx.beginPath();ctx.arc(x,y,r,0,2*PI);ctx.fillStyle=color;ctx.fill()}
 function label(x,y,str,color=white,size=17){
   ctx.fillStyle=color;ctx.font='600 '+size+'px system-ui';ctx.textAlign='center';ctx.fillText(str,x,y);
 }
 function arrow(a,b,color,w=3){
   const t=Math.atan2(b[1]-a[1],b[0]-a[0]);line([a,b],color,w);
   line([-.5,0,.5].map(k=>k?[b[0]-10*cos(t+k),b[1]-10*sin(t+k)]:b),color,w);
 }
 let handles=[],previous=0,last=0,settle;
 function render(){
   ctx.clearRect(0,0,500,260);
   const values=sliders.map(input=>{
     input.previousElementSibling.textContent=input.value;
     return +input.value;
   });
   box.querySelector('output').textContent=paint(...values);
 }
 function paint(v,a,b,c,d){
   if(id===0){
     const u=v/100,A=1+(a-1)*u,B=b*u,C=c*u,D=1+(d-1)*u;
     const P=(x,y)=>[250+57*(x*A+y*B),130-57*(x*C+y*D)];
     for(let i=-8;i<=8;i++){
       line([P(i,-8),P(i,8)],'#30556a');line([P(-8,i),P(8,i)],'#30556a');
     }
     line([[0,130],[500,130]]);line([[250,0],[250,260]]);
     line([[0,0],[1,0],[1,.65],[.5,1],[0,.65],[0,0]].map(p=>P(...p)),gold,3,'#ffda6625');
     line([P(.4,0),P(.4,.4),P(.6,.4),P(.6,0)],gold,2);
     handles=[P(1,0),P(0,1)];
     handles.forEach((p,i)=>{arrow(P(0,0),p,i?coral:aqua);dot(...p,7,i?coral:aqua)});
     const det=+(A*D-B*C).toFixed(6);
     return '当前矩阵 [['+round(A)+', '+round(B)+'], ['+round(C)+', '+round(D)+']]　行列式 '+det+'　秩 '+(det?2:[A,B,C,D].some(x=>abs(x)>1e-8)?1:0)+(det?' · 可逆':' · 不可逆');
   }
   if(id===1){
     // 绕横轴旋转的抛物面，按视角投影截圆和母线。
     const P=(x,t)=>[250+290*(x-.5)*cos(b*rad)+96*sqrt(x)*sin(t)*sin(b*rad),130-96*sqrt(x)*cos(t)];
     const ring=x=>seq(72,k=>P(x,v*rad*k));
     line([P(0,0),[250+175*cos(b*rad),130]],gray,2);
     for(let j=1;j<=20;j++)line(ring(j/20),'#51c9c6a0',1.3);
     for(let j=0;j<=16;j++)line(seq(45,x=>P(x,j*v*rad/16)),j===16?white:'#57e7ca65',1.3);
     const center=[P(a,0)[0],130];
     line([center,...ring(a),center],gold,2,'#ffda6640');
     dot(...center,4,gold);
     label(95,28,'x = '+a,gold);
     return '半径 √x = '+round(sqrt(a))+'　已扫面积 '+round(PI*a*v/360)+'　整圆面积 '+round(PI*a);
   }
   if(id===2){
     const flux=x=>b*4/(1+(x/5)**2)**1.5;
     const now=performance.now(),dt=(now-last)/1000;
     const emf=last&&dt>0?-a*(flux(v)-flux(previous))/dt/1000:0;
     previous=v;last=now;clearTimeout(settle);
     if(emf)settle=setTimeout(render,110);
     const x=250+15*v;
     for(let i=-2;i<=2;i++){
       ctx.beginPath();ctx.ellipse(250+8*i,82,16,52,0,0,PI*2);ctx.strokeStyle='#987444';ctx.lineWidth=4;ctx.stroke();
     }
     for(let i=0;i<2;i++){
       const north=i===(b>0?1:0);
       ctx.fillStyle=north?coral:'#51abe8';ctx.fillRect(x-49+i*49,64,49,36);
       label(x-24+i*49,89,north?'N':'S','#102637',20);
     }
     for(let i=-2;i<=2;i++)line(seq(28,t=>[250+8*i+16*cos(t*PI-PI/2),82+52*sin(t*PI-PI/2)]),gold,3);
     line([[45,198],[455,198]]);
     line(seq(160,t=>[70+t*360,198-flux(24*t-12)*12]),aqua,2);dot(x,198-flux(v)*12,5,gold);
     const angle=Math.max(-1,Math.min(1,emf))*1.16;
     line(seq(32,t=>[408+39*sin((2*t-1)*1.16),56-39*cos((2*t-1)*1.16)]),gray,3);
     arrow([408,56],[408+36*sin(angle),56-36*cos(angle)],gold);
     label(350,42,'−');label(466,42,'+');label(84,28,'磁通量 / mWb',aqua,14);
     return '每匝 '+round(flux(v))+' mWb　感应电动势 '+round(emf)+' V';
   }
   if(id===3){
     const gap=22*a,lambda=b/25,spacing=.002*b/a;
     const hue='hsl('+(700-b)*.92+' 94% 67%)';
     for(let x=18;x<356;x+=3)for(let y=0;y<260;y+=3){
       const wave=k=>cos(hypot(x-18,y-130+k*gap)*2*PI/lambda-v*rad);
       ctx.globalAlpha=.1+.85*((wave(1)+wave(-1))/2)**2;
       ctx.fillStyle=hue;ctx.fillRect(x,y,3,3);
     }
     ctx.globalAlpha=1;
     for(const k of [-1,1])dot(18,130+k*gap,5,white);
     for(let y=0;y<260;y++){
       ctx.globalAlpha=cos(PI*(y-130)/22/spacing)**2;
       ctx.fillStyle=hue;ctx.fillRect(379,y,70,1);
     }
     ctx.globalAlpha=1;line([[463,130],[463,130+22*spacing]],gold,2);
     for(const y of [130,130+22*spacing])line([[454,y],[472,y]],gold,2);
     return '屏距 2 m　相邻亮纹间距 Δx = '+round(spacing)+' mm';
   }
   if(id===4){
     function poly(x){
       let y=x,k=x;
       for(let n=3;n<=v;n+=2){k*=-x*x/(n*(n-1));y+=k}
       return y;
     }
     const P=(x,y)=>[250+x*56,130-y*72];
     line([P(-4,0),P(4,0)]);line([P(0,-1.65),P(0,1.65)]);
     for(let i=-4;i<=4;i++)label(250+i*56,150,i,gray,14);
     [Math.sin,poly].forEach((fn,j)=>{
       line(seq(250,t=>P(8*t-4,fn(8*t-4))),j?gold:aqua,j?2:5);
       dot(...P(a,fn(a)),5,j?gold:aqua);
     });
     label(105,24,'sin x',aqua);label(385,24,v+' 次近似',gold);
     return '真值 '+round(sin(a))+'　近似 '+round(poly(a))+'　绝对误差 '+abs(sin(a)-poly(a)).toPrecision(3);
   }
   if(id===5){
     const t=a*rad,depth=(x,y)=>(x-.5)*sin(t)+(y-.5)*cos(t);
     const P=(x,y,z)=>[250+242*((x-.5)*cos(t)-(y-.5)*sin(t)),179+102*depth(x,y)-110*z];
     const blocks=[];let volume=0;
     for(let i=0;i<v;i++)for(let j=0;j<v;j++){
       const x=(i+.5)/v,y=(j+.5)/v,h=1-(x*x+y*y)/2;
       volume+=h/v/v;
       const corners=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([p,q])=>[p/v,q/v]);
       blocks.push({h,corners,z:depth(x,y)});
     }
     for(const {h,corners} of blocks.sort((p,q)=>p.z-q.z)){
       const top=corners.map(p=>P(...p,h)),bottom=corners.map(p=>P(...p,0));
       for(let i=0;i<4;i++){
         const j=(i+1)%4;
         if([-cos(t),sin(t),cos(t),-sin(t)][i]>0)
           line([top[i],top[j],bottom[j],bottom[i]],'#183849',1,i%2?'#24878c':'#175976');
       }
       line(top,'#193949',1,'hsl('+(194-49*h)+' 68% '+(40+30*h)+'%)');
     }
     return v*v+' 根柱子　近似体积 '+round(volume)+'　误差 '+round(volume-2/3);
   }
   if(id===6){
     handles=[[250-v/2,c],[250+v/2,d]];
     const charges=[a,b];
     // 沿库仑场的单位方向积分，遇到电荷或画布边缘时停止。
     for(let i=0;i<2;i++){
       if(!charges[i])continue;
       const sign=Math.sign(charges[i]);
       for(let j=0;j<14;j++){
         let x=handles[i][0]+14*cos(j*PI/7),y=handles[i][1]+14*sin(j*PI/7);
         const pts=[[x,y]];
         for(let k=0;k<210;k++){
           let dx=0,dy=0;
           for(let m=0;m<2;m++){
             const X=x-handles[m][0],Y=y-handles[m][1],f=charges[m]/Math.max(hypot(X,Y),1)**3;
             dx+=f*X;dy+=f*Y;
           }
           const n=hypot(dx,dy);if(n<1e-9)break;
           x+=sign*2.4*dx/n;y+=sign*2.4*dy/n;pts.push([x,y]);
           if(x<0||x>500||y<0||y>260||handles.some(([p,q],m)=>charges[m]&&hypot(p-x,q-y)<13))break;
         }
         line(pts,'#62c6c6',1.3);
         const k=Math.floor(pts.length*.47);
         if(k>4)arrow(pts[k-3*sign],pts[k+3*sign],aqua,1.6);
       }
     }
     handles.forEach(([x,y],i)=>{
       dot(x,y,17,charges[i]>0?coral:charges[i]<0?'#66bafa':gray);
       label(x,y+6,(charges[i]>0?'+':'')+charges[i],'#102637');
     });
     dot(250,(c+d)/2,4,gold);
     return '黄色中点 · '+(a===b?'合场强为零':a>b?'场强朝右侧电荷方向':'场强朝左侧电荷方向');
   }
   if(id===7){
     const rows=[[[1,1,3],[2,3,8]],[[1,1,3],[0,1,2]],[[1,0,1],[0,1,2]],[[1,0,1],[0,1,2]]][v];
     label(250,40,['写出增广矩阵','第 2 行 − 2 × 第 1 行','第 1 行 − 第 2 行','读出解并代回检验'][v],aqua,21);
     for(const x of [98,395]){
       const h=x===98?13:-13;
       line([[x+h,65],[x,65],[x,191],[x+h,191]],white,3);
     }
     line([[289,70],[289,186]],gray,2);
     rows.forEach((row,i)=>row.forEach((val,j)=>label(155+j*90,111+54*i,val,i===2-v?gold:white,30)));
     label(250,232,['x + y = 3      2x + 3y = 8','2 − 2 = 0    3 − 2 = 1    8 − 6 = 2','1 − 0 = 1    1 − 1 = 0    3 − 2 = 1','1 + 2 = 3      2 × 1 + 3 × 2 = 8'][v],gold);
     return ['先消去第二行的 x','第二行只剩 y = 2','再消掉第一行的 y','解为 x = 1，y = 2'][v];
   }
   if(id===8){
     const left=v<1.5?2:2*(a-c*b)/(a+b),right=v<1.5?0:2*a*(1+c)/(a+b);
     const t=v-1.5;
     line([[15,170],[485,170]],gray,3);
     for(const [x,m,s,color] of [[202+40*t*left,a,left,aqua],[254+40*t*right,b,right,gold]]){
       ctx.fillStyle=color;ctx.fillRect(x-26,120,52,37);
       label(x,145,m+'kg','#112b3c',15);
       for(const k of [-16,16])dot(x+k,162,8,white);
       if(s)arrow([x,92],[x+s*23,92],color);
       label(x,color===aqua?48:73,round(s)+' m/s',color,14);
     }
     label(250,216,v<1.5?'碰撞前':v===1.5?'接触瞬间 · 碰后速度':'碰撞后');
     return '总动量 '+round(a*left+b*right)+' kg·m/s　总动能 '+round((a*left**2+b*right**2)/2)+' J';
   }
   const P=(r,t)=>[132+78*r*cos(t),224-78*r*sin(t)];
   const arc=(r,angle)=>seq(64,x=>P(r,x*angle*rad));
   for(let i=1;i<=6;i++)line(arc(i/2,65),'#34536b');
   for(let i=0;i<=60;i+=10)line([P(0,0),P(3,i*rad)],'#34536b');
   for(const [r,color] of [[.2,aqua],[v,gold]])line([...arc(r,a),...arc(r+b,a).reverse()],color,2,color+'66');
   label(132,245,'O');label(253,246,'r = '+v,gold);
   return '环扇面积 '+round((v+b/2)*b*a*rad)+'　微元近似 '+round(v*b*a*rad);
 }
 let frame=0,progress=0;
 function stop(){cancelAnimationFrame(frame);frame=0;play.textContent=progress?'▶ 继续':'▶ 播放'}
 play.onclick=()=>{
   if(frame){stop();return}
   if(!progress){last=0;previous=+main.min;}
   const duration=id===7?8000:id===8?6000:5000;
   const start=performance.now()-progress*duration;
   play.textContent='Ⅱ 暂停';
   function tick(now){
     if(!box.isConnected){stop();return}
     progress=Math.max(0,Math.min(1,(now-start)/duration));
     main.value=id===7?Math.min(3,Math.floor(progress*4)):+main.min+progress*(main.max-main.min);
     if(id!==2||!last||+main.value!==previous||progress===1)render();
     if(progress<1)frame=requestAnimationFrame(tick);
     else{progress=0;stop()}
   }
   frame=requestAnimationFrame(tick);
 };
 function manual(){progress=0;stop();render()}
 reset.onclick=()=>{sliders.forEach(x=>x.value=x.defaultValue);last=0;manual()};
 sliders.forEach(s=>s.oninput=()=>{if(s!==main)last=0;manual()});
 big.hidden=!document.fullscreenEnabled;
 big.onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await box.requestFullscreen()};
 box.onfullscreenchange=()=>big.textContent=document.fullscreenElement?'退出':'全屏';
 if([0,2,6].includes(id)){
   canvas.style.touchAction='none';canvas.style.cursor='grab';
   let handle=0;
   function drag(e){
     const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*500/rect.width,y=(e.clientY-rect.top)*260/rect.height;
     if(e.type==='pointerdown'){
       canvas.setPointerCapture(e.pointerId);
       if(handles.length)handle=Number(hypot(x-handles[0][0],y-handles[0][1])>hypot(x-handles[1][0],y-handles[1][1]));
     }
     if(!canvas.hasPointerCapture(e.pointerId))return;
     if(id===0){main.value=100;sliders[1+handle].value=(x-250)/57;sliders[3+handle].value=(130-y)/57}
     if(id===2)main.value=(x-250)/15;
     if(id===6){main.value=2*abs(x-250);sliders[3+handle].value=y}
     manual();
   }
   canvas.onpointerdown=canvas.onpointermove=drag;
 }
 render();
}
catalog.forEach(([key],i)=>{
   const [subject,c,u]=key.split('/');
   if(subject===document.body.dataset.subject&&c===document.querySelector('[data-tutorial]').dataset.tutorial)
     mount(document.querySelector('#unit'+u+' .lead'),i);
 });
})();
