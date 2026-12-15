// 横坐标为调节量，曲线上标记当前读数。各章实验不参与解锁和计分。
const experiments={
 calculus2:[
 [2,'x',4,'固定 y=2，观察 z=x²y 的 x 偏导',x=>4*x,'偏导'],
 [6,'常数项 d',10,'原点到 3x+4y=d 的距离',x=>x/5,'距离'],
 [4,'半径 r',5,'圆盘半径加倍，面积会变成几倍？',x=>Math.PI*x*x,'面积'],
 [1,'参数 t',6,'沿 (3t,4t) 从原点出发，看看走了多远',x=>5*x,'弧长'],
 [6,'半径 R',5,'F=(x,y,z) 穿出球面的通量',x=>4*Math.PI*x**3,'外通量'],
 [2,'项数 n',10,'从 1 开始每项减半，看看部分和如何接近 2',x=>2*(1-0.5**x),'部分和']],
 probability:[
 [5,'甲组占比（成）',10,'甲组命中率 20%，乙组 60%，试着让总命中率达到 40%',x=>60-4*x,'总命中率 %'],
 [4,'正面次数 k',8,'抛 8 次公平硬币，哪种正面次数最可能？',k=>[1,8,28,56,70,56,28,8,1][k]/256,'概率'],
 [5,'成功概率（成）',10,'成功记 1，失败记 0。找出方差最大的位置',x=>x*(10-x)/100,'方差'],
 [3,'样本量 n',36,'总体标准差为 6，观察均值的标准误',x=>6/Math.sqrt(x),'标准误',1],
 [6,'样本量 n',36,'总体标准差为 3，置信水平 95%，观察区间宽度',x=>2*1.96*3/Math.sqrt(x),'宽度',1],
 [3,'样本均值',15,'原假设均值 10，标准误 2，找出 Z=2 的位置',x=>(x-10)/2,'Z']],
 circuits:[
 [3,'电压 V',12,'电阻 3 kΩ，试着让电流达到 3 mA',x=>x/3,'电流 mA'],
 [2,'下端电阻 Ω',10,'电源 12 V，上端 2 Ω，观察分压',x=>12*x/(2+x),'输出 V'],
 [6,'负载 Ω',12,'开路电压 12 V，内阻 3 Ω。找到功率峰值',x=>144*x/(3+x)**2,'功率 W'],
 [5,'相角 °',90,'电压 10 V、电流 2 A，观察有功功率',x=>20*Math.cos(x*Math.PI/180),'有功 W'],
 [6,'线电流 A',10,'线电压 220√3 V，功率因数为 1',x=>660*x,'总功率 W'],
 [5,'时间 s',6,'初值 2 V，终值 10 V，时间常数 1 s',x=>10-8*Math.exp(-x),'电压 V'],
 [6,'负载 Ω',100,'波阻抗 50 Ω，试着消除反射',x=>(x-50)/(x+50),'反射系数']],
 control:[
 [6,'前向增益',10,'单位负反馈，给定为 1。观察偏差',x=>1/(1+x),'偏差'],
 [4,'第一级增益',8,'两级串联，第二级增益为 3',x=>3*x,'总增益'],
 [1,'时间 s',8,'单位阶跃，时间常数 2 s，观察一阶响应',x=>1-Math.exp(-x/2),'输出'],
 [6,'增益 K',8,'特征式 s²+4s+K=0。找出两个根重合的增益',x=>2*Math.sqrt(Math.abs(4-x)),'两根距离'],
 [3,'角频率 rad/s',10,'G=1/(s+1)，观察精确幅频曲线（横轴线性）',x=>-10*Math.log10(1+x*x),'幅值 dB'],
 [1,'偏差',8,'比例系数取 3，看控制量如何改变',x=>3*x,'控制量'],
 [5,'采样序号 k',10,'极点 −0.8 的自然响应，观察交替衰减',x=>(-0.8)**x,'响应']]
};
const traces=[
 ['输入 2、5，计算平均数',['读入 a=2，b=5','转成浮点数 2.0','相加得到 7.0','除以 2.0 得 3.5','按两位小数输出 3.50']],
 ['n=6，逐轮查看偶数和',['s=0，i=2','加 2，s=2','加 4，s=6','加 6，s=12','i=8，退出并返回 12']],
 ['跟踪 fact(3) 的调用栈',['fact(3)','3 × fact(2)','3 × 2 × fact(1)','3 × 2 × 1 × fact(0)','返回 1','返回 1 × 1 = 1','返回 2 × 1 = 2','返回 3 × 2 = 6']],
 ['a=2，b=5，跟踪交换',['a=2，b=5','temp=2，a=2，b=5','temp=2，a=5，b=5','temp=2，a=5，b=2']],
 ['找出第一个最大值的位置',['数组 [−3,−1,−1]，k=0','i=1，−1>−3，k=1','i=2，−1 等于 −1，保留 k=1','返回下标 1']],
 ['逐个扫描 a2b05',['从 a 开始，n=0','跳过 a，n=0','读到 2，n=1','跳过 b，n=1','读到 0，n=2','读到 5，n=3','遇到结束符，返回 3']]
];
const expConfig=experiments[document.body.dataset.subject]?.[chapter-1];
const traceConfig=traces[chapter-1];
function labScene(x){
 if(!expConfig){
  const a=traceConfig[1];
  return '<div class="trace">'+a.map((s,j)=>'<div '+(x===j?'aria-current="step"':'')+'>'+(j+1)+'　'+(j<=x?s:'…')+'</div>').join('')+'</div>'
 }
 const [,label,max,,fn,out,min=0]=expConfig;
 const vals=Array.from({length:max-min+1},(_,i)=>fn(i+min));
 const lo=Math.min(0,...vals),hi=Math.max(0,...vals),fmt=v=>Number(v.toFixed(4));
 const X=i=>48+(i-min)*318/(max-min),Y=v=>148-114*(v-lo)/(hi-lo);
 let fig=path('M48 24V148M48 '+Y(0)+'H378','none',ink,1.6)+txt(24,38,fmt(hi),12)+txt(24,151,fmt(lo),12)+txt(48,170,min,14)+txt(366,170,max,14);
 const discrete=document.body.dataset.subject==='probability'&&chapter===2||document.body.dataset.subject==='control'&&chapter===7;
 if(!discrete)fig+=path(vals.map((y,j)=>(j?'L':'M')+X(min+j)+' '+Y(y)).join(''),'none',green,3);
 else fig+=vals.map((v,j)=>path('M'+X(j)+' '+Y(0)+'V'+Y(v),'none',green,3)+circ(X(j),Y(v),4,green)).join('');
 fig+=path('M'+X(x)+' 148V'+Y(fn(x)),'none',ink,1.5,'stroke-dasharray="4 4"')+circ(X(x),Y(fn(x)),6,gold);
 return '<div class="diagram">'+sv(fig,402,182,label+'与'+out)+'</div><output class="labread">'+label+' = '+x+'　'+out+' = '+fmt(fn(x))+'</output>'
}
function moveLab(value){
 const input=el('dial');input.value=value;
 el('labview').innerHTML=labScene(+input.value);
 el('backLab').disabled=input.value===input.min;
 el('nextLab').disabled=input.value===input.max
}
function resetHands(){moveLab(el('dial').min)}
function studyFigure(i){
 const t=topics[i];
 const formula='<div class="formula"><b>'+t.formula+'</b></div>';
 const [unit,label,max,task,,,min=0]=expConfig||[6,'执行步骤',traceConfig[1].length-1,traceConfig[0]];
 if(i+1!==unit)return formula;
 return formula+hands(label,'<p class="goal">'+task+'</p><div id="labview" aria-live="polite">'+labScene(min)+'</div><div class="stepping"><button id="backLab" disabled onclick="moveLab(+el(\'dial\').value-1)">上一步</button><input type="range" aria-label="'+label+'" id="dial" min="'+min+'" max="'+max+'" value="'+min+'" oninput="moveLab(this.value)"><button id="nextLab" onclick="moveLab(+el(\'dial\').value+1)">下一步</button></div>')
}
