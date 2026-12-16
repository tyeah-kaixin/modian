// 本课每章的互动图解，依次定义位置、标题、步数、操作说明和绘制函数。
const courseWorkshops={
fields1:[0,'投影到法线',6,'场大小为 5，平面面积为 2。转动绿色矢量，读取橙色法向投影。',k=>{
 const a=Math.PI*k/6,u=72*Math.sin(a),v=-72*Math.cos(a);
 return [path('M28 93H283M142 10V175','none',ink,1.5)+txt(105,21,'正法线',14)+txt(55,115,'平面',14)+path('M142 '+(93+v)+'h'+u,'none',ink,1.4,'stroke-dasharray="4 4"')+(k===3?circ(129,93,4,gold):vectors(129,93,0,v,'#c46b13'))+vectors(142,93,u,v)+txt(314,59,k*30+'°',19)+txt(314,92,'法向分量',15)+txt(314,120,fix2(5*Math.cos(a)),20),'通量 = 5 × 2 × cos('+k*30+'°) = '+fix2(10*Math.cos(a))+'。'+(k<3?'沿正法向穿出。':k===3?'场平行于平面。':'从反方向穿入。')]
}],
fields2:[3,'沿电场读电势',6,'两极板相距 6 cm。将黄色探针从左板推向右板，读出局部电势。',k=>{
 const x=50+k*50;
 return [rowOf(7,i=>path('M'+(50+i*50)+' 37V146','none',i%6?'#c6d4ce':ink,i%6?1.5:5))+rowOf(3,i=>vectors(68,57+i*34,264,0))+circ(x,91,9,gold,ink,2)+txt(x,22,(12-2*k)+' V',17)+txt(50,171,'0 cm',14)+txt(350,171,'6 cm',14)+txt(200,171,'E 沿 +x',15),'x = '+k+' cm，电势 '+(12-2*k)+' V。每厘米下降 2 V，对应向右的电场 200 V/m。']
}],
fields3:[3,'绕导线量磁场',5,'电流 2π A 垂直向外。把测点移远，比较圆周和磁场强度。',k=>{
 const r=12*(k+1);
 return [circ(122,94,r,'none',green,2)+circ(122,94,5,'#fff',ink,1.5)+circ(122,94,1.5,ink,ink,1)+path('M127 94H'+(122+r),'none',ink,1.6)+vectors(122+r,94,0,-66/(1+k))+circ(122+r,94,3.5,gold,ink,2)+txt(292,54,'r = '+(k+1)+' cm',17)+txt(292,94,'H = '+fix2(100/(k+1))+' A/m',16)+txt(292,133,'逆时针环绕',14),'半径 '+(k+1)+' cm 时，圆周长约 '+fix2(2*Math.PI*(k+1))+' cm。H 与半径成反比。']
}],
fields4:[4,'移动镜像电荷',4,'真空中将 4 nC 电荷逐步移离接地平面，观察镜像位置与吸力。',k=>{
 const d=3*(k+1),u=10*d;
 return [path('M200 26V153','none',ink,5)+txt(200,17,'接地面',14)+txt(200-u,60,'镜像',14)+txt(200+u,60,'实电荷',14)+circ(200-u,88,14,'#a5e6da',ink,2)+circ(200+u,88,14,gold,ink,2)+txt(200-u,94,'−',20)+txt(200+u,94,'+',20)+path('M'+(200-u)+' 120h'+(2*u),'none',ink,1.5)+txt(200,175,'两电荷间距 '+2*d+' cm',15),'距平面 '+d+' cm，吸力约 '+fix2(40/(k+1)**2)+' μN，指向接地面。']
}],
fields5:[0,'从磁通读电动势',8,'按八分之一周期推进。上方是磁通，下方是感应电动势，两条曲线均已归一化。',k=>{
 const a=k*Math.PI/4,x=68+k*38;
 const wave=(f,y,c)=>path('M68 '+y+'H372','none',ink,1)+path(rowOf(153,i=>(i?'L':'M')+(68+2*i)+' '+fix2(y-31*f(Math.PI*i/76))),'none',c,2.5)+circ(x,y-31*f(a),5,gold,ink,2);
 return [path('M'+x+' 8V163','none',ink,1.2)+txt(32,47,'Φ',18)+txt(32,133,'e',18)+wave(Math.cos,42,green)+wave(Math.sin,128,red)+txt(68,180,'0',14)+txt(220,180,'T/2',14)+txt(372,180,'T',14),'t = '+k+'T/8，磁通为峰值的 '+fix2(Math.cos(a))+' 倍，电动势为峰值的 '+fix2(Math.sin(a))+' 倍。']
}],
fields6:[0,'跟踪一个波峰',8,'按八分之一周期观察 cos(ωt−βz)。黄点标记同一个波峰，横轴向右为 +z。',k=>{
 const a=k*Math.PI/4,x=48+k*36;
 return [path('M13 94H384','none',ink,1.5)+path(rowOf(185,i=>(i?'L':'M')+(16+2*i)+' '+fix2(94-48*Math.cos(a-2*Math.PI*(2*i-32)/288))),'none',green,3)+circ(x,46,7,gold,ink,2)+txt(x,24,k+'T/8',14)+txt(48,170,'0',15)+txt(192,170,'λ/2',15)+txt(336,170,'λ',15)+txt(380,115,'+z',14),'经过 '+k+'T/8，波峰沿 +z 前进 '+fix2(k/8)+' 个波长。']
}],
};
