// 每章围绕一道例题改变一步或一个参数，练习过程与通关进度独立。
const workshopKey=document.body.dataset.subject+chapter;
const rowOf=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const fix2=n=>Number(n.toFixed(2));
function cells(a,active=-1,y=86){
 const dx=Math.min(68,370/a.length);
 return a.map((v,i)=>g(200+(i-(a.length-1)/2)*dx,y,rect(-dx/2+2,-22,dx-4,44,9,i===active?gold:'#fffdf7',ink,2)+txt(0,6,v,17))).join('')
}
function network(points,edges,selected){
 return edges.map(([a,b])=>path('M'+points[a].join(' ')+'L'+points[b].join(' '),'none',ink,2)).join('')+
 Object.entries(points).map(([name,[x,y]])=>circ(x,y,18,selected.includes(name)?gold:'#fff',ink,2)+txt(x,y+6,name,17)).join('')
}
function vectors(x,y,u,v,c=green){
 const t=Math.atan2(v,u),X=x+u,Y=y+v;
 return path('M'+x+' '+y+'L'+X+' '+Y,'none',c,3)+g(X,Y,'<g transform="rotate('+t*180/Math.PI+')">'+path('M-10 -5L0 0L-10 5',c,c,2)+'</g>')
}
function plane(radius,points){
 return path('M73 91H328M200 7V178','none',ink,1.6)+txt(345,95,'Re',13)+txt(220,15,'Im',13)+circ(200,91,radius,'none',green,2)+points.map(([x,y,label])=>circ(200+x,91-y,5,gold,ink,2)+txt(200+x+14,87-y,label,14)).join('')
}
function sticks(values,active){
 const scale=56/Math.max(1,...values.map(Math.abs)),dx=320/values.length;
 return path('M22 90H378','none',ink,2)+values.map((v,i)=>{
  const x=40+dx*(i+.5),y=90-v*scale;
  return path('M'+x+' 90V'+y,'none',green,4)+circ(x,y,6,i===active?gold:'#fff',ink,2)+txt(x,y+(v<0?23:-13),fix2(v),15)+txt(x,177,i,13)
 }).join('')
}
const workshops={
 structures1:[5,'循环层数 n',7,'增加循环层数，数一数新增的格子。',k=>[rowOf(k+1,i=>rowOf(k+1-i,j=>rect(117+j*22,10+i*21,17,17,3,i===k?gold:'#87dcca',ink,1))),'n = '+(k+1)+'，加法共 '+(k+1)*(k+2)/2+' 次']],
 structures2:[4,'插入步骤',2,'向前走两步，把 B 接在 A 与 C 之间。',k=>[network({A:[80,48],B:[200,138],C:[320,48]},k===2?['AB','BC']:k===1?['AC','BC']:['AC'],'B')+txt(200,18,k===2?'A → B → C':'A → C',15),['先保留原链，B 独立。','先让 B 指向 C，后半段不会丢。','再让 A 指向 B，插入完成。'][k]]],
 structures3:[5,'读后缀式',7,'每次读一个符号，黄色表示当前栈顶。',k=>{
  const stack=[[],[5],[5,2],[5,2,3],[5,6],[11],[11,4],[7]][k];
  return [cells(['5','2','3','×','+','4','−'],k-1,44)+cells(stack.length?stack:['空'],stack.length-1,132),'已读 '+k+' 个符号，栈底在左，栈顶在右。']
 }],
 structures4:[4,'后序遍历',6,'沿左、右、根的顺序点下一步，看哪些节点已经访问。',k=>[network({A:[205,24],B:[115,85],C:[300,85],D:[60,150],E:[165,150],F:[245,150]},['AB','AC','BD','BE','CF'],'DEBFCA'.slice(0,k)),'后序序列　'+('DEBFCA'.slice(0,k)||'尚未访问')]],
 structures5:[4,'最短路径',4,'依次确定距离最小的点，观察 D 的暂定距离。',k=>[network({A:[45,90],B:[200,25],C:[200,152],D:[355,90]},['AB','AC','BC','BD','CD'],'ACBD'.slice(0,k))+txt(113,47,4,15)+txt(113,139,1,15)+txt(215,95,2,15)+txt(287,47,1,15)+txt(287,139,6,15),['从 A 出发。','确定 A，D 仍为 ∞。','确定 C，D 暂为 7。','确定 B，D 降到 4。','确定 D，最短路为 A → C → B → D。'][k]]],
 structures6:[3,'插入排序',3,'每次将黄色元素插进左侧有序区，核对右移次数。',k=>[cells([[5,2,4,1],[2,5,4,1],[2,4,5,1],[1,2,4,5]][k],[0,0,1,0][k])+txt(200,149,'有序区长度 '+(k+1),17),'第 '+k+' 趟，累计右移 '+[0,1,2,5][k]+' 次。']],
 discrete1:[5,'真值表',3,'切换赋值，观察 p→q 何时为假。',k=>[cells(['p','q','p→q','与 p'],-1,48)+cells([k>>1,k%2,+(k!==2),+(k===3)],2,115),['前件假，蕴含为真。','前件假，蕴含为真。','前件真而后件假，蕴含为假。','两者都真，原式也为真。'][k]]],
 discrete2:[4,'量词否定',3,'三人各对应一格，增加读过书的人数。',k=>[cells([0,1,2].map(i=>i<k?'已读':'未读')),k===3?'人人都读过书，否定为假。':'还有 '+(3-k)+' 人没读过书，否定为真。']],
 discrete3:[3,'交集人数',23,'两组分别有 32、28 人，调节重叠人数，试着让并集等于 45。',k=>[circ(142+k*1.5,90,74,'#83d8d799')+circ(258-k*1.5,90,72,'#ffda5588')+txt(118,96,27-k,19)+txt(200,96,k+5,18)+txt(282,96,23-k,19),'交集 '+(k+5)+' 人，并集 '+(55-k)+' 人。']],
 discrete4:[5,'哈斯图',3,'切换高亮的元素，找 2 和 3 的共同上界。',k=>[network({'1':[200,158],'2':[120,93],'3':[280,93],'6':[200,27]},['12','13','26','36'],'1236'[k]),['1 是共同下界。','2 不能被 3 整除。','3 不能被 2 整除。','6 同时被 2 和 3 整除。'][k]]],
 discrete5:[4,'两步游走',3,'高亮从 1 出发走两步的终点，允许原路折返。',k=>[network({'1':[85,90],'2':[195,30],'3':[195,150],'4':[310,150]},['12','23','13','34'],String(k+1)),'从 1 到 '+(k+1)+' 的两步走法有 '+[2,1,1,1][k]+' 种。']],
 discrete6:[2,'模 4 加法',3,'调整第二个加数，找出 1 的加法逆元。',k=>[cells([1,'+',k,'≡',(1+k)%4],4),'除以 4 的余数是 '+(1+k)%4+(k===3?'，找到逆元了！':'。')]],

 complex1:[5,'三次根',2,'切换 k，观察相邻两根在圆上的夹角。',k=>{
  const θ=(2*k+1)*Math.PI/3;
  return [plane(65,[[32.5,56.3,'①'],[-65,0,'②'],[32.5,-56.3,'③']])+vectors(200,91,65*Math.cos(θ),-65*Math.sin(θ)),'k = '+k+'，角度 '+(60+120*k)+'°，模为 2。']
 }],
 complex2:[3,'复指数',8,'改变虚部，观察 exp(iθ) 在单位圆上旋转。',k=>[plane(65,[])+vectors(200,91,65*Math.cos(k*Math.PI/4),-65*Math.sin(k*Math.PI/4)),'θ = '+(45*k)+'°，实部 '+fix2(Math.cos(k*Math.PI/4))+'，虚部 '+fix2(Math.sin(k*Math.PI/4))]],
 complex3:[5,'展开区域',6,'沿实轴非负方向改变 z，看选择哪个公比。',k=>[plane(46,[[23*k,0,'z']]),['中心是奇点。','用 z/2。','用 z/2。','用 z/2。','z=2 是奇点。','用 2/z。','用 2/z。'][k]+'　z = '+k/2]],
 complex4:[4,'积分路径',5,'移动分母的三阶极点 a，判断能否直接套用公式。',k=>[plane(54,[[k*20,0,'a']]),'a = '+fix2(k*20/27)+(k<3?'，在圆内，用二阶导。':'，在圆外，积分为零。')]],
 complex5:[4,'留数求和',5,'扩大积分圆，观察它包围的两个极点 0 和 1。',k=>[plane(12*(k+1),[[0,0,'0'],[48,0,'1']]),'半径 '+(k+1)/4+'，'+(k<3?'只围住零点，积分为 −2πi。':k===3?'路径经过极点，不能直接使用留数定理。':'两点都在内，积分为 2πi。')]],
 complex6:[5,'初值响应',12,'拖动时间，检查 y=2−exp(−2t) 从哪里出发。',k=>[path('M40 25V154H370M40 34H370','none',ink,1.4)+path(rowOf(61,j=>(j?'L':'M')+(40+j*5.5)+' '+(34+60*Math.exp(-j/10))),'none',green,3)+circ(40+k*27.5,34+60*Math.exp(-k/2),6,gold)+txt(20,40,'2',14)+txt(20,98,'1',14)+txt(365,174,'t',14),'t = '+k/4+'，y ≈ '+fix2(2-Math.exp(-k/2))]],
 mechanics1:[5,'受力图',3,'逐步补全斜面上静止箱子的三个力。',k=>[path('M94 178L335 39','none',ink,3)+g(200,94,'<g transform="rotate(-30)">'+rect(-27,-22,54,44,3,gold)+'</g>')+(k>=1?vectors(200,94,0,68,'#b34728')+txt(216,163,'G',15):'')+(k>=2?vectors(200,94,87,-50)+txt(299,44,'T',15):'')+(k>=3?vectors(200,94,-40,-69)+txt(142,26,'N',15):''),['先把箱子单独取出来。','重力竖直向下。','绳力平行斜面向上。','支持力垂直斜面，三个力平衡。'][k]]],
 mechanics2:[4,'移动载荷',6,'移动 12 kN 的载荷，观察两支座如何分担。',k=>[rect(50,87,300,9,2,gold)+vectors(50,165,0,-64)+vectors(350,165,0,-64)+vectors(50+50*k,25,0,57,'#ac4e34')+txt(30,115,'A',16)+txt(370,115,'B',16)+txt(200,138,'跨度 6 m',15),'距 A '+k+' m，左反力 '+(12-2*k)+' kN，右反力 '+2*k+' kN。']],
 mechanics3:[1,'顶点平衡',4,'改变斜杆与水平线的夹角，观察同一载荷下的压力。',k=>{
  const a=(k+2)*10*Math.PI/180,x=138*Math.cos(a),y=138*Math.sin(a);
  return [path('M'+(200-x)+' '+(55+y)+'L200 55L'+(200+x)+' '+(55+y),'none',ink,4)+vectors(200,7,0,44,'#bc5130')+vectors(200-x/2,55+y/2,x*.45,-y*.45)+vectors(200+x/2,55+y/2,-x*.45,-y*.45)+txt(264,30,'10 kN',15),'夹角 '+(20+10*k)+'°，每根压力约 '+fix2(5/Math.sin(a))+' kN。']
 }],
 mechanics4:[5,'推力高度',5,'把推力作用点往上移，比较先滑动还是先倾倒。',k=>{
  const h=(k+1)/4;
  return [path('M70 161H340')+rect(180,11,60,149,2,'#fff9e5')+vectors(106,160-h*100,70,0)+vectors(210,85,0,56,'#b34728')+circ(240,160,5,gold)+txt(268,151,'支点',14),'高度 '+h+' m，倾倒需 '+fix2(30/h)+' N，滑动需 40 N。'+(k===2?'同时临界。':k<2?'先滑动。':'先倾倒。')]
 }],
 mechanics5:[5,'纯滚动速度',8,'从接地点开始，沿轮缘观察地面参考系中的速度。',k=>{
  const a=k*Math.PI/4,x=160+56*Math.sin(a),y=90+56*Math.cos(a);
  return [path('M50 146H345')+circ(160,90,56,'#fffdf7')+vectors(160,90,37,0)+circ(x,y,5,gold)+(k&&k<8?vectors(x,y,37*(1-Math.cos(a)),37*Math.sin(a),'#ac4e34'):''),'该点速率 '+fix2(4*Math.sin(a/2))+' m/s，轮心速率 2 m/s。']
 }],
 mechanics6:[5,'力矩与转速',6,'逐秒计算圆盘角速度，合力矩恒为 2 N·m。',k=>[circ(190,96,62,'#fff')+circ(190,96,5,gold)+vectors(190,34,100,0)+txt(314,39,'6 N',16)+txt(190,102,4*k+' rad/s',17),'经过 '+k+' s，角速度为 '+4*k+' rad/s。']],
 mechanics7:[2,'能量分配',6,'圆盘质量取 1 kg，看看下降过程中释放的重力势能去了哪里。',k=>[rect(50,64,300,46,4,'#fff')+(k?rect(50,64,k*100/3,46,2,gold,ink,1)+rect(50+k*100/3,64,k*50/3,46,2,'#85dec9',ink,1):'')+txt(200,144,'黄色为平动，绿色为转动',15),'下降 '+k/10+' m，平动 '+fix2(k*2/3)+' J，转动 '+fix2(k/3)+' J。']],
 dsp1:[5,'卷积结果',3,'依次点亮每个输出，查看是哪两项相减。',k=>[sticks([1,1,-1,-1],k),'n = '+k+'，'+['1−0=1','2−1=1','1−2=−1','0−1=−1'][k]]],
 dsp2:[3,'极点位置',6,'沿实轴移动因果系统的唯一极点，查看稳定性。',k=>[plane(58,[[14.5*k,0,'×']]),'极点 '+k/4+(k<4?' 在单位圆内，稳定。':k===4?' 在单位圆上，不满足绝对可和。':' 在单位圆外，不稳定。')]],
 dsp3:[2,'DFT 频率格',3,'切换频率格，观察例题 [1,2,0,0] 的四个频谱值。',k=>[plane(48,[])+vectors(200,91,48*Math.cos(k*Math.PI/2),48*Math.sin(k*Math.PI/2)),'W₄ 的 '+k+' 次幂为 '+['1','−j','−1','j'][k]+'，X['+k+'] = '+['3','1−2j','−1','1+2j'][k]]],
 dsp4:[5,'蝶形合并',1,'分别查看偶支和奇支如何组成两对输出。',k=>[path('M108 40H273M108 137H273M108 40L273 137M108 137L273 40','none',green,3)+txt(66,46,k?'−2':'4',19)+txt(66,144,k?'2j':'6',19)+txt(328,46,k?'−2+2j':'10',17)+txt(328,144,k?'−2−2j':'−2',17)+txt(260,119,'−',18),'上支 X['+k+'] 相加，下支 X['+(k+2)+'] 相减，左下已乘旋转因子。']],
 dsp5:[5,'逐拍输出',5,'每走一步，上一拍的输出会通过反馈支路返回。',k=>[sticks([1,1.5,.75,.375,.1875,.09375].slice(0,k+1),k),'h['+k+'] = '+[1,1.5,.75,.375,.1875,.09375][k]]],
 dsp6:[4,'预畸变',7,'沿数字频率轴移动，看模拟频率如何变化，取 T=1。',k=>[sticks(Array.from({length:8},(_,i)=>2*Math.tan(i*Math.PI/16)),k),'ω = '+k+'π/8，Ω ≈ '+fix2(2*Math.tan(k*Math.PI/16))+' rad/s。']],
 dsp7:[5,'FIR 系数',4,'逐个检查五个抽头，确认中心两侧对称。',k=>[sticks([0,1/Math.PI,.5,1/Math.PI,0],k),'m = '+(k-2)+'，h['+k+'] = '+['0','1/π','1/2','1/π','0'][k]]]
};
const [workUnit,workLabel,workMax,workTask,workDraw]=workshops[workshopKey];
function workView(k){
 const [fig,reading]=workDraw(k);
 return '<div class="diagram">'+sv(fig,400,186,workLabel+'，教学示意')+'</div><output class="labread">'+reading+'</output>'
}
function moveLab(value){
 const input=el('dial');
 input.value=value;
 el('labview').innerHTML=workView(+input.value);
 el('backLab').disabled=input.value===input.min;
 el('nextLab').disabled=input.value===input.max
}
function resetHands(){moveLab(0)}
function studyFigure(i){
 const rule='<div class="formula"><b>'+topics[i].formula+'</b></div>';
 if(i!==workUnit)return rule;
 return rule+hands(workLabel,'<p class="goal">'+workTask+'</p><div id="labview" aria-live="polite">'+workView(0)+'</div><div class="stepping"><button id="backLab" disabled onclick="moveLab(+el(\'dial\').value-1)">上一步</button><input type="range" id="dial" min="0" max="'+workMax+'" aria-label="'+workLabel+'" value="0" oninput="moveLab(this.value)"><button id="nextLab" onclick="moveLab(+el(\'dial\').value+1)">下一步</button></div>')
}
