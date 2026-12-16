// 本课每章的互动图解，依次定义位置、标题、步数、操作说明和绘制函数。
const courseWorkshops={
numerical1:[3,'舍入到一位小数',10,'把真值从 1.20 移到 1.30，观察最近的刻度何时改变。',k=>{
 const x=40+32*k,a=1.2+k/100,b=k<5?1.2:1.3,z=k<5?40:360;
 return [path('M40 105H360','none',ink,2)+rowOf(11,i=>path('M'+(40+32*i)+' 105v'+(i%5?7:14),'none',ink,2))+rowOf(3,i=>txt(40+160*i,143,(1.2+i*.05).toFixed(2),15))+path('M'+z+' 105V70H'+x+'V105','none',green,3)+circ(z,105,10,gold,ink,2)+circ(x,70,6,red)+txt(x,46,a.toFixed(2),16),'舍入得 '+b.toFixed(1)+'，绝对误差 '+Math.abs(a-b).toFixed(2)+'，最大为 0.05。']
}],
numerical2:[3,'同步更新两个未知量',5,'解 4x＋y＝8、x＋2y＝6。每步都用上一轮的两个数。',k=>{
 let x=0,y=0;for(let i=0;i<k;i++) [x,y]=[(8-y)/4,(6-x)/2];
 return [txt(200,24,'雅可比迭代 · 第 '+k+' 轮',16)+[x,y].map((v,i)=>g(55,49+i*63,txt(-22,20,'xy'[i],18)+rect(0,0,238,30,6,'#fff',ink,1)+rect(0,0,v*76,30,5,i?blue:gold,ink,1)+txt(286,20,fix2(v),16))).join(''),'下一轮 x＝(8－'+y+')/4，y＝(6－'+x+')/2。']
}],
numerical3:[3,'沿切线找 √2',4,'从 x＝3 开始，橙色切线与横轴的交点是下一步的近似值。',k=>{
 let a=3;for(let i=0;i<k;i++)a=(a+2/a)/2;
 const b=(a+2/a)/2,X=x=>32+102*x,Y=x=>138-15*(x*x-2);
 return [path('M22 138H370M32 16V175','none',ink,2)+path('M32 168Q185 168 338 33','none',green,3)+path('M'+X(a)+' 138V'+Y(a),'none',ink,1.5,'stroke-dasharray="4 4"')+path('M'+X(b-.45)+' '+(138+13.5*a)+'L'+X(a+.1)+' '+(Y(a)-3*a),'none','#cd542f',3)+circ(X(a),Y(a),5,blue,ink,1)+circ(X(b),138,5,gold,ink,1)+txt(100,34,'f(x)＝x²－2',16)+txt(325,163,'第 '+k+' 步',15),'x＝'+a.toFixed(7)+'，下一步为 '+b.toFixed(7)+'，当前残差 '+(a*a-2).toPrecision(3)+'。']
}],
numerical4:[1,'两端权重与插值',8,'沿着 (0,2) 到 (4,6) 的直线移动，观察两端各占几成。',k=>{
 const x=56+36*k,y=131-12*k,t=k/8;
 return [path('M56 131L344 35','none',green,3)+path('M'+x+' '+y+'V151','none',ink,1.5,'stroke-dasharray="4 4"')+txt(56,110,'(0,2)',15)+txt(344,62,'(4,6)',15)+circ(56,131,5,blue)+circ(344,35,5,red)+circ(x,y,7,gold,ink,2)+rect(56,154,288,16,4,blue,ink,1)+rect(344-288*t,154,288*t,16,3,red,ink,1)+txt(116,29,'x＝'+4*t,16),'蓝色权重 '+(1-t)+'，橙色权重 '+t+'。估值为 '+(2+4*t)+'。']
}],
numerical5:[2,'把梯形切得更细',4,'对 x² 在 [0,1] 求积，每次把段数翻倍，比较估计与 1/3。',k=>{
 const n=2**k,X=i=>49+300*i/n,Y=i=>154-130*(i/n)**2;
 let s=0;const mesh=rowOf(n,i=>{s+=(i*i+(i+1)**2)/(2*n**3);return path('M'+X(i)+' 154V'+Y(i)+'L'+X(i+1)+' '+Y(i+1)+'V154Z','#ffe8a4',ink,1.5)});
 return [mesh+path('M49 15V154H360','none',ink,2)+path('M49 154Q199 154 349 24','none',green,3)+txt(49,175,0,15)+txt(349,175,1,15)+txt(132,39,n+' 个梯形',17),'梯形和 '+s.toFixed(6)+'，比真实积分大 '+(s-1/3).toFixed(6)+'。']
}],
numerical6:[3,'欧拉法沿斜率前进',5,'求 y′＝y、y(0)＝1。步长取 0.2，比较折线与绿色精确解。',k=>{
 const X=i=>44+60*i,Y=y=>154-72*(y-1),f=i=>Y(1.2**i);
 return [path('M44 16V154H366','none',ink,2)+path('M44 154'+rowOf(50,i=>'L'+X((i+1)/10)+' '+Y(Math.exp((i+1)/50))),'none',green,3)+rowOf(k,i=>path('M'+X(i)+' '+f(i)+'L'+X(i+1)+' '+f(i+1),'none',ink,2))+rowOf(k+1,i=>circ(X(i),f(i),5,i===k?gold:blue,ink,2))+rowOf(6,i=>txt(X(i),176,i/5,14))+txt(120,35,'y＝eˣ',18,green),'x＝'+k/5+'，欧拉估值 '+(1.2**k).toFixed(5)+'，精确解约 '+Math.exp(k/5).toFixed(5)+'。']
}],
};
