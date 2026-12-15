// 各章实验依次指定知识点、参数、范围、初值、目标与绘图函数。
const round=n=>Number(n.toFixed(3));
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const line=(x,y,u,v,c=ink,w=2)=>path('M'+x+' '+y+'L'+u+' '+v,'none',c,w);
const arrow=(x,y,u,v,c=green)=>{
 const a=Math.atan2(v-y,u-x);
 return line(x,y,u,v,c,4)+[-.52,.52].map(b=>line(u,v,u-11*Math.cos(a+b),v-11*Math.sin(a+b),c,4)).join('');
};
const dot=(x,y)=>circ(x,y,6,gold,ink,2);
function graph(fn,a,b,low,high,draw=()=>'',labels=['x','y']){
 const X=x=>35+350*(x-a)/(b-a),Y=y=>155-130*(y-low)/(high-low);
 const curve=(f,c=green,start=a,end=b)=>path(range(101,i=>{
  const x=start+(end-start)*i/100;
  return (i?'L':'M')+round(X(x))+' '+round(Y(f(x)));
 }),'none',c,3);
 return range(6,i=>line(35+70*i,25,35+70*i,155,'#c4e3d9',1))+line(24,Y(0),399,Y(0))+line(X(0),15,X(0),164)+txt(409,Y(0)+5,labels[0],15)+txt(X(0)-10,14,labels[1],14)+draw(X,Y,curve)+curve(fn)
}
function lamps(values,labels){
 const w=360/values.length;
 return values.map((v,i)=>g(30+w*(i+.5),82,rect(-w*.39,-39,w*.78,77,12,v?gold:'#fff',ink,2)+txt(0,10,v,30)+txt(0,68,labels[i],17))).join('');
}
function bars(entries,max){
 return entries.map(([label,value],j)=>g(0,29+j*52,txt(53,6,label,16)+rect(102,-14,274,27,7,'white',ink,1.6)+rect(103,-13,272*value/max,25,6,[blue,gold,red][j],'none')+txt(401,6,round(value),15))).join('');
}
function grid(x,y,values,lit){
 return g(x,y,values.map((v,i)=>g(i%2*56,Math.floor(i/2)*55,rect(0,0,50,49,7,lit.includes(i)?gold:'#fff',ink,2)+txt(25,32,v,23))).join(''));
}
function rayPair(x,y){
 return line(48,90,372,90)+line(210,8,210,172)+arrow(210,90,262,38,green)+arrow(210,90,210+26*x,90-26*y,'#ce5735');
}
const labs={
 digital:[
 [1,'十进制数',0,15,1,5,11,'让 8、2、1 三个位同时亮起。',n=>[lamps([...n.toString(2).padStart(4,'0')].map(Number),[8,4,2,1]),[8,4,2,1].filter(x=>n&x).join(' + ')||'0']],
 [3,'输入编号',0,3,1,1,3,'依次试 00、01、10、11，找到输出为 0 的组合。',n=>{
  const a=n>>1,b=n&1,y=1-a*b;
  return [line(68,58,169,58)+line(68,119,169,119)+path('M160 34H213A55 55 0 0 1 213 144H160Z','white')+circ(277,89,9,'white')+line(286,89,344,89)+txt(202,97,'&amp;',29)+[[63,58,a],[63,119,b],[360,89,y]].map(([x,z,v])=>circ(x,z,21,v?gold:'white')+txt(x,z+7,v,21)).join(''),'A = '+a+'，B = '+b+'，Y = '+y]
 }],
 [2,'输入编号',0,7,1,1,7,'依次改变三个输入，让和位与进位一起亮。',n=>{
  const bits=[n>>2,n>>1&1,n&1],s=bits.reduce((a,b)=>a+b);
  return [lamps([...bits,s>>1,s&1],['A','B','低位进位','进位','和位']),bits.join(' + ')+' = '+s]
 }],
 [5,'时钟拍数',1,8,1,2,5,'初态为 0，T 恒为 1。走到第三次变为高电平的那一拍。',n=>[txt(29,54,'CP',16)+txt(29,130,'Q',16)+range(8,j=>g(60+42*j,0,path('M0 68V32H21V68H42','none',j<n?ink:'#b8c8c5',2)+path(j%2?'M0 107V143H42':'M0 143V107H42','none',j<n?green:'#b8c8c5',3)))+line(60+42*n,12,60+42*n,163,'#ce5735'),'第 '+n+' 拍后 Q = '+(n%2)]],
 [3,'计数拍数',0,9,1,1,6,'从 00 出发，让模 3 计数器走完两圈。',n=>[range(3,j=>g(78+j*130,72,circ(0,0,34,n%3===j?gold:'white')+txt(0,8,['00','01','10'][j],23)+(j<2?arrow(37,0,91,0):'')))+path('M338 107V141H78V110L69 121M78 110L87 121','none',green),'已走完 '+Math.floor(n/3)+' 圈，当前为 '+['00','01','10'][n%3]]]
 ],
 linear:[
 [1,'右下角 d',0,5,1,1,3,'把两行调到相同，观察行列式变为 0。',d=>[grid(49,35,[1,3,1,d],[0,3])+txt(288,79,'1 × '+d+' − 3 × 1',21)+txt(288,122,'= '+(d-3),28,green),'主对角线乘积 '+d+'，副对角线乘积 3']],
 [1,'结果位置',1,4,1,1,3,'按行依次选结果中的位置，找到第 2 行第 1 列。',n=>{
  const r=(n-1)>>1,c=(n-1)%2;
  return [grid(14,35,[1,2,3,4],[2*r,2*r+1])+txt(145,97,'×')+grid(170,35,[2,0,1,3],[c,c+2])+txt(341,97,'= '+[4,6,10,12][n-1],24),'第 '+(r+1)+' 行 × 第 '+(c+1)+' 列']
 }],
 [3,'第二条直线斜率',-2,2,.5,-1,1,'蓝线 y=kx+1，绿线 y=x。让它们平行且不重合。',k=>[graph(x=>x,-2,2,-5,5,(X,Y,C)=>C(x=>k*x+1,'#257bc5')),k===1?'无解，截距不同':'唯一交点的 x = '+round(1/(1-k))]],
 [4,'红向量的纵坐标',-3,3,1,1,-2,'绿向量 (2,2)，红向量 (2,y)。让两箭头垂直。',y=>[rayPair(2,y),'内积 = 4 + 2 × ('+y+') = '+(4+2*y)]],
 [1,'特征值 λ',-2,2,.5,1.5,-1,'绿箭头为原向量，红箭头为变换结果。让它反向且等长。',k=>[line(88,163,332,17)+arrow(210,90,260,60)+arrow(210,90,210+50*k,90-30*k,'#ce5735')+dot(210,90),'长度变为原来的 '+Math.abs(k)+' 倍']],
 [6,'对角元 a',-2,3,1,-1,1,'对角阵 diag(1,a) 对应 x²+ay²。把 a 调到最小的正整数。',a=>[graph(x=>x*x,-1,1,-3,3,(X,Y,C)=>C(y=>a*y*y,'#ce5735'),['t','f']),'绿线为 t²，红线为 a·t²，'+(a>0?'正定':a===0?'半正定，非正定':'不定')]]
 ],
 calculus:[
 [1,'横坐标 x',1,3,.1,1,2,'约分后沿直线靠近 x=2，观察空心点的高度。',x=>[graph(t=>t+2,0,3.5,0,6,(X,Y)=>dot(X(x),Y(x+2))+circ(X(2),Y(4),6,'white',ink,2)),x===2?'极限是 4，原式在这里没有定义':'函数值 = '+round(x+2)]],
 [1,'增量 h',0,2,.1,1,0,'让 y=x² 上第二个点靠近 (1,1)，看割线变为切线。',h=>[graph(t=>t*t,0,3.2,-2,11,(X,Y,C)=>C(t=>1+(2+h)*(t-1),'#ce5735',.3,3)+dot(X(1),Y(1))+dot(X(1+h),Y((1+h)**2))), (h?'割线斜率 ':'切线斜率 ')+round(2+h)]],
 [3,'横坐标 x',-1.8,1.8,.1,-1,1,'沿 y=x³−3x 移动，找到斜率由负变正的点。',x=>[graph(t=>t**3-3*t,-2,2,-3,3,(X,Y)=>dot(X(x),Y(x**3-3*x))),'斜率 = '+round(3*x*x-3)+'，'+(Math.abs(x)===1?x>0?'极小点':'极大点':Math.abs(x)<1?'正在下降':'正在上升')]],
 [1,'常数 C',-3,3,1,2,0,'原函数 y=x²+C 的导数都是 2x。让曲线通过原点。',k=>[graph(x=>x*x+k,-2,2,-3,7,(X,Y)=>dot(X(0),Y(k))),'纵截距 = '+k+'，斜率公式始终为 2x']],
 [1,'矩形个数',2,32,1,5,32,'用右端点矩形估算 ∫₀¹x² dx，增加到 32 个，比较精确值 1/3。',n=>[graph(x=>x*x,0,1,0,1.2,(X,Y)=>range(n,j=>rect(X(j/n),Y(((j+1)/n)**2),350/n,Y(0)-Y(((j+1)/n)**2),0,gold,ink,1))),'矩形总面积 ≈ '+round((n+1)*(2*n+1)/(6*n*n))]],
 [2,'初始值',-2,2,.5,-1,1,'每条曲线都满足 y′=y。找出经过 (0,1) 的那条。',k=>[graph(x=>k*Math.exp(x),-1,1,-6,6,(X,Y)=>dot(X(0),Y(k))),'y(0) = '+k+'，y(1) ≈ '+round(k*Math.E)]]
 ],
 physics:[
 [1,'折返距离 / m',0,6,1,2,6,'先向东走 6 米，再向西返回。让位移为零。',n=>[arrow(60,49,360,49)+(n?arrow(360,97,360-50*n,97,'#ce5735'):'')+range(7,j=>txt(60+50*j,146,j,17)),'位移 '+(6-n)+' m，路程 '+(6+n)+' m']],
 [5,'力臂 / m',.1,1,.1,.3,.8,'保持垂直向下的力为 10 N，试出 8 N·m 的力矩。',d=>[rect(42,44,330,15,7,'white')+dot(60,51)+arrow(60+300*d,57,60+300*d,137,'#ce5735')+txt(65,90,'支点',15)+txt(60+300*d,161,'10 N',15),'力矩大小 '+round(d*10)+' N·m']],
 [1,'频率 / Hz',1,5,1,1,3,'图中横轴共 1 秒，让振子完成三次往返。',n=>[graph(t=>Math.cos(n*2*Math.PI*t),0,1,-1.25,1.25,undefined,['t','x']),'周期约 '+round(1/n)+' s']],
 [2,'体积 / L',1,6,1,1,4,'等温时 pV=240 kPa·L，让压强降到 60 kPa。',v=>[rect(48,52,324,78,3,'white')+rect(50,54,v*51,74,0,'#91dcca','none')+range(12,j=>circ(52+(j%4+.4)*v*12,67+23*Math.floor(j/4),4,blue,ink,1))+rect(50+v*51,48,10,86,2,gold),'p = '+round(240/v)+' kPa']],
 [1,'对外功 / J',0,200,10,30,120,'吸热量固定为 200 J。让内能增加 80 J。',w=>[bars([['吸热',200],['对外功',w],['内能增加',200-w]],200),'ΔU = '+(200-w)+' J']],
 [2,'试探点位置',-2,2,.25,-1,0,'两端是等量正电荷，找到两个电场正好抵消的位置。',x=>{
  const a=60/(3+x)**2,b=60/(3-x)**2,p=210+50*x;
  return [line(60,90,360,90)+[60,360].map(t=>circ(t,90,22,gold)+txt(t,97,'+',23)).join('')+arrow(p,48,p+10+a*1.5,48)+arrow(p,132,p-10-b*1.5,132,'#ce5735')+dot(p,90),x===0?'两侧场强等大反向':x>0?'合场向左':'合场向右']
 }],
 [4,'法线夹角 / °',0,90,5,30,90,'匀强磁场 B=1 T，面积 1 m²。转到磁通量为零。',n=>[range(5,i=>arrow(42,26+32*i,378,26+32*i,'#67acbc'))+'<g transform="rotate('+n+' 210 90)">'+line(210,23,210,157,ink,7)+arrow(210,90,282,90,'#ce5735')+'</g>','红箭头为法线，Φ ≈ '+round(Math.cos(n*Math.PI/180))+' Wb']],
 [2,'双缝间距 / mm',.5,2,.25,.75,1.5,'λ=600 nm，屏距 2 m。让条纹间距变成 0.8 mm。',d=>[rect(25,24,370,128,10,ink)+range(35,i=>{const x=210+(i-17)*24/d;return x<38||x>382?'':rect(x-4/d,31,8/d,114,3,gold,'none')}),'相邻明纹间距 '+round(1.2/d)+' mm']],
 [4,'速度 v/c',0,.9,.1,.3,.8,'原长 10 米的杆沿自身方向运动，试出测量长度为 6 米时的速度。',v=>[bars([['原长',10],['运动长度',10*Math.sqrt(1-v*v)]],10),'L = '+round(10*Math.sqrt(1-v*v))+' m']],
 [5,'量子数 n',1,5,1,1,3,'试着找到含有三个半波的定态。',n=>[graph(t=>Math.sin(n*Math.PI*t),0,1,-1.25,1.25,(X,Y)=>line(385,25,385,155),['x','ψ']),'能量为基态的 '+n*n+' 倍，内部节点 '+(n-1)+' 个']]
 ]
};
const experiment=labs[document.body.dataset.subject][chapter-1];
function labView(n){
 const [unit,label,min,max,step,initial,target,goal,render]=experiment;
 const [drawing,caption]=render(n);
 return '<div class="diagram">'+sv(drawing,420,180,label+'，'+caption)+'</div><output class="labread" for="dial">'+label+' = '+n+'<br>'+caption+'</output><div class="msg" role="status">'+(Math.abs(n-target)<1e-6?'✓ 达成目标！可以继续尝试其他数值。':'拖动滑块，观察图中的变化。')+'</div>'
}
function resetHands(){el('dial').value=experiment[5];el('labview').innerHTML=labView(experiment[5])}
function studyFigure(i){
 const [unit,label,min,max,step,initial,target,goal]=experiment;
 const guide='<div class="formula"><b>'+topics[i].formula+'</b></div>';
 if(unit!==i+1)return guide;
 return guide+hands(label,'<p class="goal">'+goal+'</p><div id="labview">'+labView(initial)+'</div><input id="dial" aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+initial+'" oninput="el(\'labview\').innerHTML=labView(+this.value)">');
}
