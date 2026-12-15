const labData={
shift:['平移压缩后的矩形','拖动右移量，让新脉冲从 2 开始，在 3 处结束。','右移量',0,3,.5,1,2],
conv:['滑动矩形做卷积','拖动时间 t，找出两个宽度为 2 的矩形完全重叠的时刻。','时间 t',0,4,.25,1,2],
period:['数一数周期','改变角频率，试着在 0 到 2π 秒内画出三个完整周期。','角频率',1,5,1,2,3],
sinc:['改变脉冲宽度','把宽度调到首个正零点为 2π 的位置。图中纵轴是带符号的频谱。','宽度',.5,3,.5,2,1],
decay:['让积分收敛','给 e²ᵗ 增加衰减，找到让图中曲线开始下降的最小可选 σ。','实部 σ',1,4,.5,2,2.5],
poles:['移动第二个极点','固定一个极点为 −3。调节另一个实极点，让它在 −2，观察稳定性。','极点实部',-2,3,1,2,-2],
sample:['从连续波形读数','在一秒内对 2 Hz 余弦等间隔取样。选择 8 Hz，看蓝点如何跟随曲线。','每秒采样数',2,16,1,4,8],
alias:['找出混叠的频率','原信号为 3 kHz 余弦。试着选到第一个严格超过两倍原频率的整数档。','采样率 / kHz',4,12,1,4,7]
};
function studyFigure(i){
const f=topics[i].fig,d=labData[f];
if(d)return hands(d[0],'<p class="goal">'+d[1]+'</p><div class="diagram" id="plot'+i+'"></div><label class="goallabel">'+d[2]+' <strong id="param'+i+'"></strong><input aria-label="'+d[2]+'" id="range'+i+'" type="range" min="'+d[3]+'" max="'+d[4]+'" step="'+d[5]+'" value="'+d[6]+'" oninput="redraw('+i+',+this.value)"></label><div class="msg" role="status" id="result'+i+'"></div>','redraw('+i+','+d[6]+')')
if(f.includes('/'))return '<div class="chain">'+f.split(',').map(a=>{let [head,body]=a.split('/');return '<span><b>'+head+'</b><br>'+body+'</span>'}).join(' → ')+'</div>'
let [image,caption]=graph(f);return '<figure>'+image+'<figcaption>'+caption+'</figcaption></figure>'
}
function redraw(i,v){let f=topics[i].fig,d=labData[f],[image,caption]=graph(f,v);
el('range'+i).value=v;el('param'+i).textContent=v;el('plot'+i).innerHTML=image;
el('result'+i).textContent=(v===d[7]?'✓ 达到目标！ ':'')+caption
}
function graph(f,v){
const pen=(d,c=green,w=3)=>path(d,'none',c,w),t=(x,y,a,c=ink)=>txt(x,y,a,15,c),b='#2577bf',o='#c25430';
const stroke=(fn,x=42,w=370,c=green)=>pen('M'+Array.from({length:361},(_,i)=>[+(x+i*w/360).toFixed(2),+fn(i/360).toFixed(2)].join(',')).join(' L'),c);
const axes=(x=42,y=138)=>pen('M23 '+y+'H430M'+x+' 13V159',ink,1.6);
const stem=(x,y,base=137,c=green)=>pen('M'+x+' '+base+'V'+y,c)+pen('M'+(x-5)+' '+(y+(base>y?7:-7))+'L'+x+' '+y+'l5 '+(base>y?7:-7),c);
let a='',s='';
switch(f){
case 'shift':{
const l=42+90*v;a=pen('M23 68H430M42 13V157',ink,1.6)+pen('M42 68V23H222V68')+t(322,35,'原图 · 宽 2')+pen('M23 154H420',ink,1.5)+pen('M'+l+' 154v-43h90v43',b)+t(118,100,'压缩一半再右移',b);
a+=circ(42,23,4,green,green)+circ(222,23,4,'white',green,2)+circ(l,111,4,b,b)+circ(l+90,111,4,'white',b,2);
for(let j=0;j<=4;j++)a+=t(42+90*j,178,j);
s='新脉冲的非零区间为 ['+v+', '+(v+1)+')，高度不变。';break}
case 'conv':{
let L=164+60*(v-2),z=Math.min(v,4-v);
a=rect(164,15,120,45,0,'#b4e3cf',green,2)+rect(L,39,120,45,0,'#abd8ff90',b,2)+rect(Math.max(164,L),39,60*z,21,0,gold,'none',0)+t(95,26,'黄色为交集')+pen('M42 158H395',ink,2)+pen('M42 158L212 95L382 158')+circ(42+85*v,158-31.5*z,6,gold)+[0,2,4].map(k=>t(42+k*85,179,k)).join('')+t(414,158,'t');
s='交集宽度为 '+z+'，此时卷积值为 '+z+'。';break}
case 'delay':a=axes(65,150)+pen('M65 150V89H157V150')+pen('M157 150V28H249V150',b)+t(105,79,'输入')+t(322,43,'输出 × 2',b)+t(65,176,'0')+t(157,176,'1')+t(249,176,'2')+t(411,176,'t');s='输入从 0 开始，输出延迟 1 秒，幅度翻倍。';break;
case 'response':a=axes(42,155)+stroke(x=>155-120*Math.exp(-5*x),42,370,b)+stroke(x=>155-80*(1-Math.exp(-5*x)),42,370,o)+stroke(x=>75-40*Math.exp(-5*x))+t(22,40,'3')+t(22,80,'2')+t(400,174,'时间');s='蓝线为零输入，橙线为零状态。两者相加得到绿色的全响应。';break;
case 'period':a=pen('M23 91H430M42 13V161',ink,1.6)+stroke(x=>91-59*Math.cos(x*2*Math.PI*v))+t(42,184,'0')+t(227,184,'π')+t(412,184,'2π');s='cos('+v+'t) 在图中走过 '+v+' 个周期，周期约 '+(2*Math.PI/v).toFixed(2)+' 秒。';break;
case 'lines':case 'weights':{
let w=f==='weights';a=axes(222,144)+[96,348].map((x,i)=>(w?stem(x,44,144):pen('M'+x+' 144V44')+circ(x,44,4,green,green))+t(x,29,w?'3π':'2')+t(x,168,(i?'':'−')+(w?4:2))).join('')+(w?'':pen('M222 144V94',b)+circ(222,94,4,b,b)+t(241,91,1))+t(222,182,0)+t(418,165,'ω');s=w?'两侧箭头旁是傅里叶变换的冲激权重。':'复指数级数幅度谱。两侧的系数相等，中心为直流。';break}
case 'sinc':a=pen('M23 125H430M222 13V161',ink,1.6)+stroke(z=>{let x=(z-.5)*10*Math.PI*v/2;return 125-34*v*(x?Math.sin(x)/x:1)},32,380)+[-1,1].map(j=>circ(222+j*76/v,125,5,gold)).join('')+t(222,181,'0')+t(410,181,'5π')+t(34,181,'−5π');s='零频值 '+v+'，第一个正零点约为 '+ +(2/v).toFixed(2)+'π rad/s。';break;
case 'impulse':a=axes(42,155)+stroke(x=>155-7*(1+(4*x)**2),42,350,b)+stem(217,41,155)+t(250,31,'权重 5')+t(217,178,'2')+t(392,178,'4');s='蓝色为原函数。乘以位于 2 的单位冲激，得到权重为 5 的箭头。';break;
case 'decay':a=axes(42,154)+stroke(z=>154-17*Math.exp((2-v)*2*z))+t(395,176,'时间 t')+t(146,23,'加权后的幅度');s=v>2?'指数衰减，积分收敛。':v===2?'恰好抵消，常数 1 在正半轴积分发散。':'增长仍占优势，积分发散。';break;
case 'roc':case 'poles':{
const p=f==='roc',xp=x=>217+x*47;
a=(p?rect(xp(-2),16,235,141,0,'#9fdcc8','none'):rect(22,16,195,141,0,'#b9e6d5','none'))+axes(217,95)+t(415,114,'σ')+t(237,24,'jω');
if(p)a+=[-2,3].map(j=>path('M'+xp(j)+' 15V157','none',green,2,'stroke-dasharray="4 5"')+t(xp(j),180,j)).join('');
else a+=(v===1?[-3]:[-3,v]).map(j=>g(xp(j),95,pen('M-7 -7L7 7M-7 7L7 -7',o,4)+t(0,28,j))).join('')+(v===1?t(330,67,'+1 处相消',b):circ(xp(1),95,10,'none',b,2)+t(xp(1),73,'+1',b));
s=p?'绿色区域是收敛带，边界不包含在内。':v<0?'两极点均在左半平面，因果系统稳定。':v===0?'虚轴上的极点不满足严格稳定条件。':v===1?'这个位置的零极点相消，约分后只剩 −3，系统稳定。':'右侧有极点，因果系统不稳定。';break}
case 'transfer':a=axes(42,149)+stroke(x=>149-110*Math.exp(-6*x),42,370,b)+stroke(x=>149-55*(1-Math.exp(-6*x)))+t(364,78,'趋于 0.5')+t(22,44,'1')+t(401,173,'时间');s='蓝线是单位冲激响应，绿线是单位阶跃响应。后者的斜率等于前者。';break;
case 'sample':case 'alias':case 'stems':{
let dots=f==='stems',alias=f==='alias',N=dots?3:v,k=dots?1.5:alias?3:2,base=92;
const fn=x=>base-55*Math.cos(2*Math.PI*k*x);
a=pen('M23 '+base+'H430M42 13V157',ink,1.6)+stroke(fn,42,360,green);
let aliasK=alias?Math.min(3,N-3):k;
if(alias&&aliasK!==k)a+=stroke(z=>base-55*Math.cos(2*Math.PI*aliasK*z),42,360,o);
for(let j=0;j<=(dots?N:N-1);j++){let x=42+360*j/N,y=fn(j/N);a+=dots?stem(x,y,base,b)+t(x,176,j):pen('M'+x+' '+base+'V'+y,b,1.4)+circ(x,y,4.5,gold,b,2)}
if(!dots)a+=t(42,179,0)+t(394,179,alias?'1 ms':'1 s');
s=dots?'每秒一个样本。横轴标时间，正负箭头交替出现。':alias?(N<6?'绿线 3 kHz 与橙线 '+aliasK+' kHz 的采样点相同。':N===6?'恰在理论边界，换一个初相位可能丢失信息。':'高于边界，基带保留 3 kHz。'):'一秒取 '+N+' 个样本，间隔 '+ +(1/N).toFixed(3)+' 秒。右端点留给下一秒。';break}
case 'replicas':case 'lowpass':{
let lp=f==='lowpass',dx=lp?157:144;
a=(lp?rect(220-dx/2,24,dx,121,0,'#ffebad','none'):'')+axes(220,145)+[-1,0,1].map(j=>g(220+j*dx,145,pen('M-'+(lp?31.4:36)+' 0L0 -90L'+(lp?31.4:36)+' 0',j?b:green)+t(0,37,j*(lp?10:8)))).join('')+t(402,34,'kHz');
s=lp?'黄色为通过区。中间一份完整通过，两侧副本都被挡住。':'示例三角谱每隔 8 kHz 重复，三份中心分别为 −8、0、8 kHz。';break}
case 'fold':a=rect(164,24,114,114,0,'#ffebad','none')+axes(221,138)+[-10,-4,-2,2,4,10].map(k=>stem(221+k*19,48,138,Math.abs(k)===4?green:b)+t(221+k*19,164,k)).join('');s='只画原谱和两侧各一份。黄色为基带，留下 ±2 rad/s。';break;
}
return [sv(a,448,192,s),s]
}
