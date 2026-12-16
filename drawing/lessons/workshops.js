// 本课每章的互动图解，依次定义位置、标题、步数、操作说明和绘制函数。
const courseWorkshops={
drawing1:[2,'同一个点的三张投影',8,'移动空间点 A。虚线连接相同尺寸，俯视图在下，左视图在右。演示中 x 向左、y 向前、z 向上。',k=>{
 const x=6+3*k,y=18-k,z=5+3*k,u=196-4*x,v=89-2.55*z,w=196+4*y,b=89+4*y;
 return [path('M39 89H341M196 5V176','none',ink,1.8)+path('M196 89L282 175','none','#86acac',1.4)+path('M'+u+' '+v+'H'+w+'V'+b+'H'+u+'Z','none',green,1.6,'stroke-dasharray="5 4"')+txt(37,23,'主视',14)+txt(322,23,'左视',14)+txt(66,171,'俯视',14)+[[u,v],[w,v],[u,b]].map(([a,b],i)=>circ(a,b,6,[gold,red,blue][i],ink,2)).join('')+txt(322,125,'x = '+x,14)+txt(322,147,'y = '+y,14)+txt(322,169,'z = '+z,14),'A('+x+', '+y+', '+z+')。主视读 ('+x+', '+z+')，俯视读 ('+x+', '+y+')，左视读 ('+y+', '+z+')。']
}],
drawing2:[3,'升高水平面，截圆逐渐缩小',10,'圆锥高 60 mm、底半径 30 mm。移动金色截面，右边同步显示俯视投影。',k=>{
 const z=6*k,r=30-3*k,y=142-1.9*z;
 const oval=(cy,rx,c)=>'<ellipse cx="98" cy="'+cy+'" rx="'+rx+'" ry="'+rx*.25+'" fill="'+c+'" stroke="'+ink+'" stroke-width="1.8"/>';
 return [path('M38 142L98 28L158 142A60 15 0 0 1 38 142Z','#a9dafa',ink,2)+path('M98 10V162','none',ink,1,'stroke-dasharray="8 3 2 3"')+(r?oval(y,2*r,gold):circ(98,y,4,gold))+circ(298,91,60,'#dceefa',ink,2)+(r?circ(298,91,2*r,gold,ink,1.6):circ(298,91,4,gold))+path('M228 91H368M298 21V161','none',ink,1,'stroke-dasharray="9 3 2 3"')+txt(98,178,'离底 '+z+' mm',15)+txt(298,178,'俯视 · r = '+r+' mm',15),'z = '+z+' mm，截圆半径 r = 30 × '+(60-z)+' / 60 = '+r+' mm。'+(r?'右图金色区域是截面的水平投影。':'平面经过锥顶，截面缩成一个点。')]
}],
drawing3:[2,'转动截平面，看椭圆实形',12,'圆柱直径 24 mm、高 60 mm。平面绕柱轴中点处的水平直径倾斜，左侧看切口，右侧正对切面。',k=>{
 const a=5*k*Math.PI/180,c=Math.cos(a),r=27,s=r*Math.tan(a),e=r/c;
 const edge=(z)=>'<ellipse cx="100" cy="'+z+'" rx="27" ry="9" fill="none" stroke="'+ink+'" stroke-width="1.6"/>';
 const curve=rowOf(97,i=>{const t=i*Math.PI/48;return (i?'L':'M')+(100+r*Math.cos(t))+' '+(85+9*Math.sin(t)-s*Math.cos(t))});
 return [path('M73 17.5V152.5A27 9 0 0 0 127 152.5V17.5Z','#bfe5f5',ink,1.7)+edge(17.5)+edge(152.5)+path(curve+'Z',gold,ink,1.8)+path('M58 '+(85+42*Math.tan(a))+'L142 '+(85-42*Math.tan(a)),'none',green,1.6,'stroke-dasharray="4 3"')+txt(100,180,'倾角 '+5*k+'°',15)+'<ellipse cx="294" cy="85" rx="'+e+'" ry="27" fill="'+gold+'" stroke="'+ink+'" stroke-width="2"/>'+path('M229 85H359M294 47V123','none',green,1.3,'stroke-dasharray="7 3 2 3"')+txt(294,26,'截面实形',15)+txt(294,148,'长轴 '+fix2(24/c)+' mm',15)+txt(294,171,'短轴 24 mm',14),'倾角 '+5*k+'°，两端相对中心的高差各为 '+fix2(12*Math.tan(a))+' mm。'+(k?'长轴变为 '+fix2(24/c)+' mm，短轴仍为 24 mm。':'截面是直径为 24 mm 的圆。')]
}],
drawing4:[3,'旋转观察台阶和三个视图',10,'调整左端凸台高度，左侧观察角度也随之旋转。右侧三个视图始终从固定方向投影。单位为 mm。',k=>{
 const H=15+2*k,a=(12+5*k)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 const pt=([x,y,z])=>[100+2.25*((x-30)*c+(y-15)*s),103+2.25*(.43*((x-30)*s-(y-15)*c)-.903*(z-10))].join(' ');
 const face=(arr,color)=>path('M'+arr.map(pt).join('L')+'Z',color,ink,1.7);
 const body=face([[24,0,10],[60,0,10],[60,30,10],[24,30,10]],'#ffde75')+face([[60,0,0],[60,30,0],[60,30,10],[60,0,10]],'#73b9dc')+face([[24,0,10],[24,30,10],[24,30,H],[24,0,H]],'#73b9dc')+face([[0,0,H],[24,0,H],[24,30,H],[0,30,H]],gold)+face([[0,0,0],[60,0,0],[60,0,10],[24,0,10],[24,0,H],[0,0,H]],'#c4e6f6');
 const top=80-1.45*H;
 return [body+txt(100,175,'总高 '+H,15)+path('M217 80V'+top+'h34.8V65.5H304V80Z','#c4e6f6',ink,1.8)+rect(333,top,43.5,80-top,0,'#d1eafa',ink,1.8)+path('M333 65.5h43.5','none',ink,1.3,'stroke-dasharray="4 3"')+rect(217,109,87,43.5,0,'#ffedb0',ink,1.8)+path('M251.8 109V152.5','none',ink,1.6)+path('M217 84V105M304 84V105M309 80H329M255 '+top+'H329','none',green,1,'stroke-dasharray="4 3"')+txt(258,19,'主视',13)+txt(354,19,'左视',13)+txt(260,174,'俯视',13),'凸台高 '+(H-10)+'，主视和左视总高同步变为 '+H+'。俯视仍是 60 × 30，分界始终距左端 24。']
}],
drawing5:[3,'把空心套筒沿轴线剖开',8,'外径 50 mm，高 60 mm。改变通孔直径，比较俯视圆环和过轴全剖。斜线只画在材料上。',k=>{
 const d=10+4*k,w=50-d;
 return ['<defs><pattern id="metal" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 8L8 0M-1 1L1 -1M7 9L9 7" stroke="'+green+'" stroke-width="1.1"/></pattern></defs>'+circ(98,83,50,'#b6deee',ink,2)+circ(98,83,d,'white',ink,2)+path('M35 83H161M98 21V145','none',ink,1.2,'stroke-dasharray="8 3 2 3"')+rect(236,23,100,120,0,'white',ink,2)+[236,336-w].map(x=>rect(x,23,w,120,0,'url(#metal)',ink,2)).join('')+path('M286 11V154','none',ink,1.1,'stroke-dasharray="8 3 2 3"')+txt(98,169,'俯视 · 孔径 '+d,15)+txt(286,169,'全剖 · 壁厚 '+w/2,15),'孔径 '+d+' mm，单侧壁厚 (50 − '+d+') / 2 = '+w/2+' mm。沿轴剖到的材料总面积为 '+w*60+' mm²。']
}],
drawing6:[4,'在公差带上移动实测值',8,'公称尺寸 30 mm，允许偏差为 −0.030 至 −0.010 mm。每一步让实测尺寸增加 0.005 mm。',k=>{
 const n=29960+5*k,x=40+40*k,ok=n>=29970&&n<=29990,c=ok?green:'#ab4332';
 return [txt(200,26,'实测 '+(n/1000).toFixed(3)+' mm',18,c)+rect(40,80,320,26,4,'#ffcec1',ink,1.5)+rect(120,80,160,26,0,'#8fe2bf',ink,1.5)+vectors(x,42,0,32,c)+rowOf(9,i=>path('M'+(40+40*i)+' 106v8','none',ink,1.6)+(i%2?'':txt(40+40*i,133,((29960+5*i)/1000).toFixed(3),13)))+txt(200,167,ok?'合格':k<2?'低于下限':'高于上限',18,c),'实测值 '+(n/1000).toFixed(3)+' mm，'+(ok?'在允许范围内，含上下边界。':'超出允许范围 '+(Math.abs(n-(k<2?29970:29990))/1000).toFixed(3)+' mm。')+'公差带总宽 0.020 mm。']
}],
};
