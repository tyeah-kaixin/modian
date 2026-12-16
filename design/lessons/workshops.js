// 本课每章的互动图解，依次定义位置、标题、步数、操作说明和绘制函数。
const courseWorkshops={
design1:[4,'转动曲柄，观察三根杆',24,'固定两个黑色支座，拖动曲柄角度。蓝色连杆两端的距离保持不变。',k=>{
 const t=k*Math.PI/12,u=92+38*Math.cos(t),v=114-38*Math.sin(t),dx=269-u,dy=114-v,D=Math.hypot(dx,dy),a=(148**2-90**2+D*D)/(2*D),h=Math.sqrt(148**2-a*a),x=u+(dx*a+dy*h)/D,y=v+(dy*a-dx*h)/D;
 const rod=(a,b,x,y,c)=>path('M'+a+' '+b+'L'+x+' '+y,'none',ink,13)+path('M'+a+' '+b+'L'+x+' '+y,'none',c,9);
 return [circ(92,114,38,'none','#90bcae',1.5)+[92,269].map(x=>g(x,114,path('M0 0L-14 21H14Z',ink)+path('M-20 22H20'))).join('')+rod(92,114,u,v,gold)+rod(u,v,x,y,blue)+rod(x,y,269,114,red)+[[92,114],[u,v],[x,y],[269,114]].map(p=>circ(...p,5,'white',ink,2)).join('')+txt(337,36,15*k+'°',20)+txt(222,173,'3 根活动杆 · 4 个转动副',15),'曲柄转到 '+15*k+'°，摇杆与向右水平线的夹角为 '+fix2(Math.atan2(114-y,x-269)*180/Math.PI)+'°。只有一个独立输入，F = 1。']
}],
design2:[4,'从动件一周的升降',24,'凸轮一周依次推 120°、停 60°、回 120°、停 60°。观察位移曲线的斜率。',k=>{
 const s=i=>i<8?10*(1-Math.cos(Math.PI*i/8)):i<12?20:i<20?10*(1+Math.cos(Math.PI*(i-12)/8)):0,x=122+k*10,y=139-5*s(k),phase=k<8?'推程':k<12?'远休':k<20?'回程':k<24?'近休':'回到起点';
 return [rect(21,39,52,105,6,'#d9f3ea',ink,2)+rect(25,123-s(k)*4,44,17,4,gold)+path('M47 '+(122-s(k)*4)+'v-29','none',ink,6)+path('M122 21V139H376','none',ink,2)+path(rowOf(121,i=>(i?'L':'M')+(122+i*2)+' '+(139-5*s(i/5))),'none',green,3)+path('M'+x+' 139V'+y+'H122','none',ink,1.5,'stroke-dasharray="4 4"')+circ(x,y,6,gold)+txt(101,42,'20',14)+txt(107,143,'0',13)+txt(48,169,'升降',14)+txt(242,168,15*k+'° · '+phase,16),'转角 '+(15*k)+'°，位移 '+fix2(s(k))+' mm。'+(phase.endsWith('休')?'平台上位移保持不变。':'推程和回程采用简谐运动规律。')]
}],
design3:[4,'外啮合的转向与速比',24,'让 14 齿小轮顺时针转一整圈。看白色标记随两轮分别转过多少度。',k=>{
 const gear=(x,r,z,t,c)=>{
  const d=rowOf(z*4,i=>{const a=t+2*Math.PI*(Math.floor(i/4)+[-.34,-.16,.16,.34][i%4])/z,b=r+([1,2].includes(i%4)?4:-5);return (i?'L':'M')+b*Math.cos(a)+' '+b*Math.sin(a)});
  return g(x,83,path(d+'Z',c,ink,1.6)+circ(0,0,r,'none',ink,1)+path('M0 0L'+r*.69*Math.cos(t)+' '+r*.69*Math.sin(t),'none',ink,4)+circ(r*.69*Math.cos(t),r*.69*Math.sin(t),6,'white',ink,2)+circ(0,0,8,'white',ink,2))
 };
 const t=k*Math.PI/12;
 return [gear(126,36,14,t,gold)+gear(234,72,28,Math.PI/28-t/2,blue)+txt(51,77,'14 齿',15)+txt(352,77,'28 齿',15)+txt(202,178,'顺时针 '+15*k+'°　↔　逆时针 '+7.5*k+'°',15),'主动轮转 '+15*k+'°，从动轮反转 '+7.5*k+'°。齿数翻倍，转速减半。']
}],
design4:[2,'压力角与分力三角形',6,'圆周力固定为 800 N。改变压力角，比较绿色径向分力和斜向合力。',k=>{
 const a=10+5*k,y=800*Math.tan(a*Math.PI/180),h=y*.17;
 return [path('M54 150H190V'+(150-h)+'Z','#dbf3e8',ink,1.5)+vectors(54,150,136,0,'#1672be')+vectors(190,150,0,-h)+vectors(54,150,136,-h,ink)+txt(125,173,'800 N',15)+txt(292,42,'压力角 '+a+'°',17)+txt(292,86,'径向 '+Math.round(y)+' N',16,green)+txt(292,128,'合力 '+Math.round(Math.hypot(800,y))+' N',16),'α = '+a+'°，Fᵣ = 800 tan '+a+'° ≈ '+fix2(y)+' N。直齿轮的轴向分力仍为零。']
}],
design5:[3,'圆头键的有效长度',6,'键宽 12 mm，改变总长度。中间黄色直边参与平键侧面承压。',k=>{
 const L=32+6*k,w=5*L,x=200-w/2;
 return [rect(x,55,w,60,30,'#c4deff',ink,2)+rect(x+30,55,w-60,60,0,gold,ink,2)+path('M'+x+' 44V22h'+w+'v22M'+(x+30)+' 125v12h'+(w-60)+'v-12','none',ink,1.5)+txt(200,16,'总长 '+L+' mm',14)+txt(200,91,'承压段',15)+txt(200,165,'有效长度 '+(L-12)+' mm',16),'l = '+L+' − 12 = '+(L-12)+' mm。若接触高度为 4 mm，受压面积就是 '+4*(L-12)+' mm²。']
}],
design6:[4,'载荷增大，寿命怎样变化',9,'球轴承 C = 24 kN，转速 1000 r/min。把当量载荷从 3 kN 加到 12 kN。',k=>{
 const life=i=>1000000*(24/(i+3))**3/60000,Y=i=>147-120*life(i)/life(0);
 return [path('M48 20V147H365','none',ink,2)+path(rowOf(91,i=>(i?'L':'M')+(48+3.4*i)+' '+Y(i/10)),'none',green,3)+rowOf(10,i=>txt(48+34*i,169,i+3,13))+txt(377,169,'kN',13)+txt(24,24,'h',15)+circ(48+34*k,Y(k),6,gold)+txt(255,41,'P = '+(k+3)+' kN',17)+txt(255,74,fix2(life(k))+' 小时',18,green),'当前额定寿命约 '+fix2(life(k))+' 小时，为 3 kN 时的 '+fix2(100*life(k)/life(0))+'%。']
}],
};
