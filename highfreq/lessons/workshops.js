// 本课每章的互动图解，依次定义位置、标题、步数、操作说明和绘制函数。
const courseWorkshops={
highfreq1:[5,'扫过谐振峰',5,'中心频率固定为 10 MHz，逐步提高有载 Q，观察两个半功率点靠得多近。',k=>{
 const q=20+10*k,b=10/q,x=f=>200+180*(f-10),f1=Math.sqrt(100+b*b/4)-b/2;
 const curve=rowOf(321,i=>{const t=(9.1+i*1.8/320)/10;return (i?'L':'M')+fix2(x(t*10))+' '+fix2(146-114/Math.hypot(1,q*(t-1/t)))});
 return [path('M22 146H378M22 65.39H378','none',ink,1.3)+path(curve,'none',green,3)+[f1,f1+b].map(f=>circ(x(f),65.39,5,gold,ink,2)).join('')+txt(72,55,'0.707',14)+txt(200,21,'Q = '+q,16)+txt(58,170,'9.1 MHz',14)+txt(200,170,'10 MHz',14)+txt(344,170,'10.9 MHz',14),'两黄点之间的带宽为 '+fix2(10000/q)+' kHz。Q 越大，能通过的频带越窄。']
}],
highfreq2:[0,'量电流脉冲',5,'一个周期为 360°。改变导通角，观察丙类电流脉冲的宽度。',k=>{
 const a=30+24*k,t=a*Math.PI/360;
 const d=rowOf(361,i=>(i?'L':'M')+(20+i)+' '+fix2(138-97*Math.max(0,(Math.cos((i-180)*Math.PI/180)-Math.cos(t))/(1-Math.cos(t)))));
 return [path('M20 138H380','none',ink,2)+rect(200-a/2,35,a,103,0,'#ffedb4','none')+path(d,'none',green,3)+txt(200,22,'总导通角 '+a+'°',16)+txt(30,164,'0°',14)+txt(200,164,'180°',14)+txt(363,164,'360°',14),'半导通角为 '+a/2+'°，导通时间占一周期的 '+fix2(a/3.6)+'%。图中峰值归一化。']
}],
highfreq3:[2,'追踪微小扰动',4,'相位条件已满足。调节小信号环路增益，比较每绕一圈后的振幅。',k=>{
 const m=.8+.1*k;
 return [path('M22 142H378M22 100H378','none',ink,1)+rowOf(6,i=>{const h=42*m**i,x=50+60*i;return rect(x-16,142-h,32,h,4,i?green:gold,ink,1)+txt(x,133-h,fix2(m**i),14)+txt(x,165,i+' 圈',14)}),'增益模为 '+fix2(m)+'，初值取 1。'+['扰动衰减。','扰动逐圈减弱。','等幅，微扰不会增长。','振幅开始增长。','增长更快，后续稳幅需考虑非线性。'][k]]
}],
highfreq4:[1,'看包络翻折',6,'把调幅指数从 0 调到 1.5，沿红线观察取绝对值后的包络。',k=>{
 const m=k/4,w=2*Math.PI/480,draw=fn=>path(rowOf(481,i=>(i?'L':'M')+fix2(20+i*.75)+' '+fix2(98-30*fn(1+m*Math.cos(w*i),w*i))),'none',fn.length===1?red:green,2);
 return [path('M20 98H380','none',ink,1)+draw((a,t)=>a*Math.cos(20*t))+draw(a=>Math.abs(a))+txt(200,21,'m = '+m,16),'系数最低为 '+(1-m)+'。'+(m>1?'负值部分翻折，包络检波会失真。':m===1?'恰好触零，处在过调制边界。':'系数始终为正，包络保留原波形。')]
}],
highfreq5:[2,'调频波疏密',5,'调制频率固定为 1 kHz，逐步提高最大频偏。观察一毫秒内波峰的疏密。',k=>{
 const d=rowOf(541,i=>{const t=2*Math.PI*i/540;return (i?'L':'M')+fix2(20+i*2/3)+' '+fix2(90-48*Math.cos(12*t+k*Math.sin(t)))});
 return [path('M20 90H380','none',ink,1)+path(d,'none',green,2.3)+txt(200,22,'最大频偏 '+k+' kHz',15)+txt(42,165,'0 ms',14)+txt(200,165,'0.5 ms',14)+txt(356,165,'1 ms',14),'β = '+k+'，瞬时频率范围为 '+(12-k)+' 至 '+(12+k)+' kHz。振幅恒定。']
}],
highfreq6:[2,'寻找镜像电台',4,'目标固定在 90 MHz。改变高侧接收的中频，观察本振两侧的对称频率。',k=>{
 const b=k+3;
 return [path('M20 132H380','none',ink,2)+rowOf(3,i=>{const x=50+i*21*b;return path('M'+x+' 132V52','none',i===1?red:green,4)+circ(x,52,6,gold,ink,2)+txt(x,31,['目标','本振','镜像'][i],15)+txt(x,157,90+i*b,16)})+txt(200,180,'频率 / MHz',13),'目标与镜像各距本振 '+b+' MHz。两者混频后都能落到 '+b+' MHz。']
}],
};
