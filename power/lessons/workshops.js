// 本课每章的互动图解，依次定义位置、标题、步数、操作说明和绘制函数。
const courseWorkshops={
power1:[4,'比较平均值与有效值',4,'把 8 A 的矩形电流逐渐拉宽。比较橙色平均值和蓝色有效值。',k=>{
 const d=(k+1)/5,w=160*d;
 return [path('M40 140H370','none',ink,1)+path(k===4?'M40 42H360':'M40 140V42h'+w+'V140H200V42h'+w+'V140H360','none',green,3)+txt(20,48,'8 A',13)+txt(40,165,'0',14)+txt(200,165,'T',14)+txt(360,165,'2T',14)+path('M40 '+(140-98*Math.sqrt(d))+'H360','none','#397ac4',3)+path('M40 '+(140-98*d)+'H360','none','#bf6419',3,'stroke-dasharray="6 5"')+txt(200,21,'占空比 '+(k+1)*20+'%',15),'平均值 '+fix2(8*d)+' A，有效值 '+fix2(8*Math.sqrt(d))+' A。'+(k===4?'全周期恒流，两者相等。':'有效值更大，电阻发热要用它。')]
}],
power2:[3,'比较两种整流波形',6,'单相全控桥输入有效值 100 V。上图接电阻，下图为无续流支路的连续电流，逐步推迟触发。',k=>{
 const a=k*15,t=a*Math.PI/180;
 const trace=(y,cont)=>path('M56 '+y+'H380','none',ink,1)+path(rowOf(2,j=>{const x=56+162*j;return 'M'+x+' '+y+rowOf(181,i=>{const v=31*Math.sin(i*Math.PI/180);return (i===a?'L'+fix2(x+.9*i)+' '+fix2(y+(cont?v:0)):'')+'L'+fix2(x+.9*i)+' '+fix2(y+(i<a?cont?v:0:-v))})}),'none',cont?red:green,2.2);
 return [txt(200,19,'α = '+a+'°',15)+txt(27,57,'电阻',14)+txt(27,131,'连续',14)+trace(61,false)+trace(132,true)+txt(56,181,'0°',13)+txt(218,181,'180°',13)+txt(376,181,'360°',13),'平均输出约为 '+fix2(100*Math.SQRT2/Math.PI*(1+Math.cos(t)))+' V（电阻）和 '+fix2(200*Math.SQRT2/Math.PI*Math.cos(t))+' V（连续）。']
}],
power3:[5,'用谐波合成方波',4,'对照灰色目标方波，逐次加入奇次谐波。第一步只保留基波。',k=>{
 const d=rowOf(361,i=>{let v=0;for(let n=1;n<=2*k+1;n+=2)v+=Math.sin(n*i*Math.PI/180)/n;return (i?'L':'M')+(20+i)+' '+fix2(96-47*4*v/Math.PI)});
 return [path('M20 96H380','none',ink,1)+path('M20 96V49H200V143H380V96','none','#a6afb1',3)+path(d,'none',green,2.5)+txt(200,20,'最高 '+(2*k+1)+' 次',15)+txt(200,177,'一个基波周期',14),'叠加 '+(k+1)+' 个正弦分量。'+(k?'新增分量的峰值是基波的 1/'+(2*k+1)+'，跳变附近仍有过冲。':'基波峰值约为方波幅值的 1.27 倍。')]
}],
power4:[5,'跟踪降压电感电流',6,'理想 Buck 输入 24 V，电感 120 μH，频率 50 kHz，平均电流恒为 2 A。逐步增大占空比。',k=>{
 const d=(k+2)/10,w=165*d,h=4*d*(1-d),y=95+46*h;
 return [rowOf(2,i=>rect(36+i*165,33,w,124,0,'#ffedb4','none'))+path('M36 95H366','none',ink,1.4)+txt(17,100,'2 A',13)+path('M36 '+y+'l'+w+' '+(-92*h)+'L201 '+y+'l'+w+' '+(-92*h)+'L366 '+y,'none',green,3)+txt(200,21,'D = '+d+'，黄色区间为开通段',15)+txt(36,176,'0',14)+txt(201,176,'T',14)+txt(366,176,'2T',14),'输出 '+fix2(24*d)+' V，电流范围 '+fix2(2-h/2)+' 至 '+fix2(2+h/2)+' A，峰峰值 '+fix2(h)+' A。']
}],
power5:[2,'裁切正负半周',6,'纯电阻交流调压，输入有效值 100 V。增加触发角，看绿色导通区逐渐缩短。',k=>{
 const a=30*k,t=a*Math.PI/180;
 const wave=clip=>path(rowOf(361,i=>(i?'L':'M')+(20+i)+' '+fix2(98-61*(clip&&i%180<a?0:Math.sin(i*Math.PI/180)))),'none',clip?green:'#aab5b1',clip?3:2);
 return [path('M20 98H380','none',ink,1)+wave(false)+wave(true)+txt(200,22,'α = '+a+'°',16)+txt(30,178,'0°',14)+txt(200,178,'180°',14)+txt(362,178,'360°',14),'每半周导通 '+(180-a)+'°，输出有效值约为 '+fix2(100*Math.sqrt(Math.max(0,1-t/Math.PI+Math.sin(2*t)/(2*Math.PI))))+' V。']
}],
power6:[1,'比较生成脉冲',4,'上图绿色正弦参考与灰色三角载波比较。下图在参考更高时取正电平。',k=>{
 const m=(k+1)/5,r=i=>m*Math.sin(i*Math.PI/180),c=i=>Math.abs(i%40-20)/10-1;
 const curve=(f,color)=>path(rowOf(361,i=>(i?'L':'M')+(20+i)+' '+fix2(60-32*f(i))),'none',color,2.4);
 let level=-1,d='M20 160',count=0;
 for(let i=1;i<=360;i++){const p=r(i-1)-c(i-1),q=r(i)-c(i);if((p<=0&&q>0)||(p>0&&q<=0)){const x=19+i+p/(p-q);level=q>0?1:-1;d+='H'+fix2(x)+'V'+(140-20*level);if(level===1)count++}}
 return [txt(200,17,'调制比 '+m+'，载波比 9',15)+curve(c,'#97a9a6')+curve(r,green)+path('M20 140H380','none',ink,1)+path(d+'H380','none',red,2.3),'调制比为 '+m+'，一周出现 '+count+' 个正脉冲。正弦参考越高，对应的正脉冲越宽。']
}],
};
