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
 dsp7:[5,'FIR 系数',4,'逐个检查五个抽头，确认中心两侧对称。',k=>[sticks([0,1/Math.PI,.5,1/Math.PI,0],k),'m = '+(k-2)+'，h['+k+'] = '+['0','1/π','1/2','1/π','0'][k]]],
// 计算机组成原理
 organization1:[3,'平均 CPI',4,'快指令用 1 拍，慢指令用 5 拍。每次把四分之一的指令换成慢指令。',k=>{
  const p=k/4;
  return [txt(200,30,'慢指令占 '+p*100+'%',17)+rowOf(4,i=>rect(47+i*78,51,72,54,8,i<k?gold:blue,ink,2)+txt(83+i*78,84,i<k?'5 拍':'1 拍',17))+txt(200,146,'平均 '+(1+k)+' 拍 / 条',19,green),
   'CPI = '+(1-p)+' × 1 + '+p+' × 5 = '+(1+k)]
 }],
 organization2:[1,'负数的补码',3,'把 −35 写成 8 位补码，再和 23 相加。黄色标出符号位。',k=>{
  const v=[35,220,221,244][k];
  return [txt(200,33,['先写 35','逐位取反','最低位加 1','加上 00010111'][k],18)+cells([...v.toString(2).padStart(8,'0')],0)+txt(200,151,['＋35','按位反转后的中间值','−35','23 − 35 = −12'][k],18,green),
   ['35 = 32 + 2 + 1。','0 和 1 互换，8 位都要取反。','11011100 + 1 = 11011101。','11110100 按无符号读是 244，按补码读是 244 − 256 = −12。'][k]]
 }],
 organization3:[4,'Cache 组号',7,'4 组、每组 2 行。按块号依次装入，看看哪些块会进同一组。',k=>{
  const slots=rowOf(4,i=>txt(80+i*80,28,'组 '+i,16)+rowOf(2,j=>{
   const b=i+4*j;
   return rect(45+i*80,43+j*55,70,46,7,b===k?gold:b<k?'#a0e6d8':'white',ink,2)+txt(80+i*80,72+j*55,b<=k?'块 '+b:'空',16)
  }));
  return [slots,'块 '+k+' mod 4 = '+(k%4)+'，标记为 ⌊'+k+'/4⌋ = '+Math.floor(k/4)+'。']
 }],
 organization4:[4,'数组寻址',5,'数组首字节地址 100，每项 4 B。拖动下标，比较相邻元素的地址。',k=>[
  txt(200,31,'下标从 0 开始',16)+cells([0,1,2,3,4,5],k,67)+cells([100,104,108,112,116,120],k,132),
  '有效地址 = 100 + '+k+' × 4 = '+(100+k*4)+'。'
 ]],
 organization5:[4,'五级流水线',5,'每步再加入一条指令。黄色为新指令，最后一格表示写回。',k=>[
  rowOf(10,j=>txt(56+34*j,18,j+1,14))+rowOf(k+1,i=>txt(21,43+23*i,'I'+(i+1),14)+rowOf(5,j=>rect(40+34*(i+j),26+23*i,32,21,4,i===k?gold:'#a5e6da',ink,1)+txt(56+34*(i+j),42+23*i,['取','译','执','访','写'][j],13))),
  (k+1)+' 条指令，无停顿共 5 + '+k+' = '+(5+k)+' 拍。串行需 '+(5*(k+1))+' 拍。'
 ]],
 organization6:[5,'DMA 块传送',3,'模拟从外设读入一块数据，跟踪控制信息和数据流向。',k=>{
  const a=['CPU','DMA','外设','内存'],xy=[[75,41],[200,41],[75,141],[325,141]],arrows=[[0,1],[2,1],[1,3],[1,0]];
  const [from,to]=arrows[k], [x,y]=xy[from],[u,v]=xy[to];
  return [vectors(x,y,(u-x)*.68,(v-y)*.68)+a.map((s,i)=>rect(xy[i][0]-37,xy[i][1]-19,74,38,7,i===to?gold:'white',ink,2)+txt(xy[i][0],xy[i][1]+6,s,16)).join(''),
   ['CPU 写入首地址、长度和传送方向。','外设就绪后交出数据，DMA 负责搬运。','DMA 把数据送入内存并更新计数，重复至整块完成。','传送结束后，DMA 可发中断通知 CPU。'][k]]
 }],
 // 操作系统
 os1:[5,'进程状态',3,'两行依次表示 A、B。读盘与时间片到期时，观察谁获得 CPU。',k=>{
  const a=[['运行','就绪'],['阻塞','运行'],['就绪','运行'],['运行','就绪']][k];
  return [rowOf(2,i=>txt(50,62+72*i,['A','B'][i],18)+['就绪','运行','阻塞'].map((v,j)=>rect(80+97*j,34+72*i,85,44,8,v===a[i]?gold:'white',ink,2)+txt(122+97*j,62+72*i,v,17)).join('')),
  ['初始时刻，A 占用 CPU。','A 等待读盘，调度 B。','读盘完成，A 已就绪，暂不抢占 B。','B 的时间片到期，A 再次被调度。'][k]]
 }],
 os2:[4,'时间片轮转',5,'A 需 5 拍，B 需 3 拍，时间片 2 拍。沿着时间轴看每次调度。',k=>{
  const t=[0,2,4,6,7,8][k],a='AABBAABA'.slice(0,t),usedA=[...a].filter(v=>v==='A').length;
  return [txt(200,26,'时刻 '+t,17)+cells([...a.padEnd(8,'·')],t-1,78)+txt(200,145,'A 还需 '+(5-usedA)+' 拍　B 还需 '+(3-(t-usedA))+' 拍',17,green),
   ['同时到达，A 先入队。','A 用完时间片，排到 B 后面。','B 还差 1 拍，回到队尾。','两个任务都只差 1 拍，先轮到 B。','B 在时刻 7 完成，立刻切换。','A 在时刻 8 完成。'][k]]
 }],
 os3:[5,'银行家算法',3,'每次选一个剩余需求不超过可用量的进程。黄色表示下一位可完成的进程。',k=>{
  const w=['1,1','1,3','2,4','3,4'][k],order=[2,0,1];
  return [txt(200,28,'Work = ('+w+')',18,green)+rowOf(3,i=>rect(27+117*i,48,111,84,8,order[i]===k?gold:order[i]<k?'#a5e6da':'white',ink,2)+txt(82+117*i,79,'ABC'[i],18)+txt(82+117*i,111,order[i]<k?'已完成':'需 '+['2,2','1,1','1,2'][i],16))+txt(200,166,['等待分配','B','B → C','B → C → A'][k],16),
   ['初始只有 B 的两项需求都能满足。','B 还回 (0,2)，A 仍缺第一类，选 C。','C 还回 (1,1)，可以满足 A。','A 还回 (1,0)，全部完成，存在安全序列。'][k]]
 }],
 os4:[5,'FIFO 对照 LRU',6,'3 个空页框，访问串为 1、2、3、1、4、2。每行左端是下一次淘汰的页。',k=>{
  const seq=[1,2,3,1,4,2],counts=[0,0];
  const rows=['FIFO','LRU'].map((label,j)=>{
   const q=[];
   for(const v of seq.slice(0,k)){
    const i=q.indexOf(v);
    if(i===-1){counts[j]++;if(q.length===3)q.shift()}
    else if(j)q.splice(i,1);
    else continue;
    q.push(v)
   }
   return txt(54,85+62*j,label,17)+rowOf(3,i=>rect(98+66*i,58+62*j,58,41,7,q[i]===seq[k-1]&&k?gold:'white',ink,2)+txt(127+66*i,85+62*j,q[i]??'·',18))+txt(345,85+62*j,'缺 '+counts[j],16)
  }).join('');
  return [txt(200,29,k?'第 '+k+' 步　读页 '+seq[k-1]:'还没有访问',18)+rows,
   ['刚开始两种算法的队列都为空。','调入第一个页。','页框还有空位。','三个页框都已装满。','命中 1，只有 LRU 把 1 移到队尾。','调入 4，FIFO 换出 1，LRU 换出 2。','读 2 时 FIFO 命中，LRU 缺页。缺页总数分别为 4 和 5。'][k]]
 }],
 os5:[3,'索引寻址',6,'4 个直接指针后接一级间接指针。按零起编号，找逻辑块 4 的分界。',k=>[
  txt(200,24,'逻辑块 '+k,17)+cells(['直0','直1','直2','直3','间接'],Math.min(4,k),67)+(k>=4?cells([4,5,6,'…',259],k-4,140):txt(200,144,'直接定位到数据块',17,green)),
  k<4?'直接指针 '+k+' 指向目标数据块。':'先读索引块，查第 '+(k-4)+' 号表项，取得数据块地址。'
 ]],
 os6:[4,'最短寻道优先',4,'磁头从 50 出发，待处理磁道为 10、60、35、90。每步重新找最近的请求。',k=>{
  const route=[50,60,35,10,90],x=v=>30+3.4*v;
  let total=0;
  const trace=rowOf(k,i=>{total+=Math.abs(route[i+1]-route[i]);return path('M'+x(route[i])+' '+(52+28*i)+'L'+x(route[i+1])+' '+(80+28*i),'none',green,3)});
  return [path('M30 28H370','none',ink,2)+route.map(v=>txt(x(v),18,v,14)+path('M'+x(v)+' 28V174','none','#b9cec5',1)).join('')+trace+circ(x(route[k]),52+k*28,7,gold,ink,2),
   route.slice(0,k+1).join(' → ')+'，累计移动 '+total+' 个磁道。']
 }],
// 计算机网络
 network1:[4,'存储转发时延',7,'一包 1500 B，经两条链路到达终点。每步前进 1 ms，蓝色为发送，黄色为传播。',k=>{
  const x=i=>82+i*41;
  return [rowOf(8,i=>txt(x(i),26,i,14))+rowOf(2,i=>txt(42,64+60*i,'第'+(i+1)+'跳',15)+rect(x(3*i),38+i*60,(1+i)*41,40,4,blue,ink,2)+rect(x(4*i+1),38+i*60,82,40,4,gold,ink,2)+txt(x(3*i+(1+i)/2),64+i*60,'发',16)+txt(x(4*i+2),64+i*60,'传播',15))+path('M'+x(k)+' 32V151','none',green,2,'stroke-dasharray="4 4"')+txt(200,176,'t = '+k+' ms',16),
   ['第一跳速率 12 Mb/s，开始发送。','第 1 ms 发完，末位还要走 2 ms。','路由器尚未收齐。','路由器收齐，开始按 6 Mb/s 转发。','第二跳已发送一半。','末位离开路由器，继续传播。','末位仍在路上。','接收端收齐，合计 7 ms。'][k]]
 }],
 network2:[4,'两种速率上限',5,'低通带宽 3 kHz，固定为四电平。提高信噪比，观察哪条约束更紧。',k=>{
  const s=2**(k+1)-1,c=3*(k+1);
  return [txt(200,22,'线性信噪比 '+s,16)+['奈氏','香农'].map((v,i)=>txt(48,72+62*i,v,16)+rect(87,45+62*i,14*(i?c:12),40,6,i?gold:blue,ink,2)+txt(87+14*(i?c:12)+22,72+62*i,i?c:12,16)).join(''),
   '单位为 kb/s，取较小值 '+Math.min(c,12)+'。'+(c===12?'两种上限相等。':c<12?'噪声约束更紧。':'固定电平数限制了速率。')]
 }],
 network3:[1,'CRC 模二除法',4,'用 1011 除 1101000。每次将除数对齐最左边的 1 再异或。',k=>{
  const v=[104,48,28,10,1][k],bits=n=>[...n.toString(2).padStart(7,'0')];
  return [txt(200,20,k<4?'当前被除数':'余数在最后三位',15)+cells(bits(v),k<4?k:6,56)+(k<4?txt(200,107,'下一步异或',14)+cells(bits(11<<(3-k)),-1,144):txt(200,140,'1101 + 校验位 001',18,green)),
   k<4?'第 '+(k+1)+' 次对齐，同位相同得 0，不同得 1。':'余数 001，发送序列为 1101001。']
 }],
 network4:[1,'子网边界',5,'固定地址 192.0.2.139，前缀从 /24 增至 /29。黄色区间是该主机所在子网。',k=>{
  const size=256>>k,a=Math.floor(139/size)*size,b=a+size-1;
  return [txt(200,28,'192.0.2.139 / '+(24+k),18)+rect(24,65,352,38,4,'white',ink,2)+rect(24+a*1.375,65,size*1.375,38,3,gold,ink,2)+rowOf(2**k-1,i=>path('M'+(24+(i+1)*1.375*size)+' 65v38','none',ink,1))+vectors(24+139.5*1.375,40,0,22)+txt(33,126,0,14)+txt(361,126,255,14)+txt(200,159,'网络 .'+a+'　广播 .'+b,17,green),
   '块长 '+size+'，可分配 .'+(a+1)+' 至 .'+(b-1)+'，共 '+(size-2)+' 个地址。']
 }],
 network5:[2,'累积确认 ACK',3,'点击下一步，依次接收第一段、第三段、第二段。每格代表 100 字节。',k=>{
  const ack=[1001,1301,1301,1601][k],x=29+(ack-1001)*.57;
  return [rowOf(6,i=>rect(29+57*i,68,54,44,6,k>=[1,1,1,3,3,2][i]?blue:'white',ink,2)+txt(56+57*i,95,1001+100*i,14))+vectors(x,32,0,31)+txt(200,148,'ACK = '+ack,19,green),
   ['格中数字是起始序号，等待 1001。','已收到 1001 至 1300。','缓存 1501 至 1600，中间还缺 200 字节。','缺口补齐，确认号直接跳到 1601。'][k]]
 }],
 network6:[0,'DNS 解析过程',4,'以 www.example.org 为例，假设缓存未命中、无别名。黄色为本步收到请求或结果的一方。',k=>{
  const xy=[[65,95],[197,95],[337,32],[337,95],[337,158]],labels=['浏览器','解析器','根','.org','权威'],a=k===0?0:1,b=[1,2,3,4,0][k];
  const [x,y]=xy[a],[u,v]=xy[b];
  return [vectors(x,y,(u-x)*.63,(v-y)*.63)+xy.map(([x,y],i)=>rect(x-45,y-20,90,40,9,i===b?gold:'white',ink,2)+txt(x,y+6,labels[i],16)).join(''),
   ['客户端请递归解析器代查。','解析器询问根，获得 .org 的转介。','询问 .org，得到相应权威服务器的信息。','询问权威服务器，取得主机地址记录。','解析器按 TTL 缓存结果并答复客户端。'][k]]
 }],
 // 材料力学
 materials1:[3,'拉杆伸长',5,'固定左端，L = 1 m，E = 200 GPa，A = 100 mm²。右端位移按放大比例画出。',k=>{
  const w=210+k*10;
  return [txt(200,26,'拉力 '+k*4+' kN',18)+path('M44 42V137','none',ink,7)+rect(44,68,w,42,3,'#a5e6da',ink,2)+path('M254 41V142','none',ink,2,'stroke-dasharray="5 5"')+(k?vectors(44+w,89,20+k*8,0):'')+txt(200,162,'伸长 '+fix2(k*.2)+' mm',18,green),
   'ΔL = '+k*4000+' × 1000 / (200000 × 100) = '+fix2(k*.2)+' mm。']
 }],
 materials2:[3,'圆轴扭转',6,'保持 T = 0.8 kN·m，改变实心轴直径。右图显示切应力从中心到外缘的变化。',k=>{
  const d=30+k*5,r=d*1.1,t=16*800000/(Math.PI*d**3);
  return [circ(94,93,r,'#b6ebdb',ink,2)+circ(94,93,3,ink)+vectors(94,93,r,0)+txt(94,18,'d = '+d+' mm',15)+path('M199 25V150H372','none',ink,2)+path('M199 150L365 '+(150-t*.78),'none',green,4)+circ(365,150-t*.78,5,gold,ink,2)+txt(199,17,'τ',16)+txt(348,172,'外缘',14),
   'τ最大 = 16T/(πd³) ≈ '+fix2(t)+' MPa。'+(t>70?'超过许用值 70 MPa。':'满足 70 MPa 限值。')]
 }],
 materials3:[5,'剪力与弯矩',7,'6 m 简支梁跨中受 10 kN 向下集中力。移动截面，在跨中分别读左右两侧。',k=>{
  const a=k>3?k-1:k,x=50+50*a,y=159-14*Math.min(a,6-a),left=k<4;
  return [path('M50 32H350M40 45L50 32L60 45ZM340 45L350 32L360 45Z')+vectors(200,4,0,25)+txt(254,18,'10 kN',14)+txt(22,79,'V',16)+txt(22,158,'M',16)+path('M50 76H350M50 159H350','none',ink,1)+path('M50 57H200V95H350','none',green,3)+path('M50 159L200 117L350 159','none',green,3)+path('M'+x+' 26V164','none',ink,1.5,'stroke-dasharray="4 4"')+circ(x,left?57:95,6,gold,ink,2)+circ(x,y,6,gold,ink,2)+txt(200,182,'x = '+a+' m'+(a===3?(left?' 左侧':' 右侧'):''),14),
   'V = '+(left?5:-5)+' kN，M = '+5*Math.min(a,6-a)+' kN·m。'+(a===3?'剪力跳变，弯矩连续。':'')]
 }],
 materials4:[1,'截面高度',5,'弯矩固定为 12 kN·m，矩形宽 60 mm。增大截面高度，观察边缘应力。',k=>{
  const h=80+k*20,w=h*h*10,t=12e6/w,r=h*.4,u=t*.45;
  return [rect(64,93-r,48,2*r,1,'#b4eadd',ink,2)+txt(88,180,'h = '+h+' mm',14)+path('M35 93H370','none',ink,1,'stroke-dasharray="4 4"')+path('M265 93V'+(93-r)+'H'+(265-u)+'Z',red,ink,2)+path('M265 93V'+(93+r)+'H'+(265+u)+'Z',blue,ink,2)+txt(170,49,'压',16)+txt(367,140,'拉',16),
   'W = '+w+' mm³，σ最大 = 12000000 / '+w+' ≈ '+fix2(t)+' MPa。']
 }],
 materials5:[2,'莫尔圆',5,'σₓ = 80 MPa，σᵧ = 20 MPa。增大切应力，读出圆与横轴的交点。',k=>{
  const v=k*10,r=Math.hypot(30,v),x=200,y=92;
  return [path('M34 92H368M140 13V172','none',ink,1.5)+txt(380,98,'σ',15)+txt(123,19,'τ',15)+circ(x,y,1.2*r,'none',green,3)+path('M164 '+(92+v*1.2)+'L236 '+(92-v*1.2),'none',ink,2)+circ(236,92-v*1.2,5,blue,ink,1)+circ(164,92+v*1.2,5,blue,ink,1)+circ(200-1.2*r,92,5,gold,ink,2)+circ(200+1.2*r,92,5,gold,ink,2)+txt(77,81,fix2(50-r),15)+txt(322,81,fix2(50+r),15)+txt(200,182,'τ = '+v+' MPa',14),
   '圆心为 50，半径为 '+fix2(r)+' MPa。两个面内主应力为 '+fix2(50+r)+' 和 '+fix2(50-r)+' MPa。']
 }],
 materials6:[3,'端部约束',3,'假设四种支承下均适用欧拉公式。保持 EI 和实际长度不变，比较临界力。',k=>{
  const mu=[2,1,.7,.5],p=1/mu[k]**2;
  return [mu.map((v,i)=>rect(28+92*i,123-26/v**2,68,26/v**2,3,i===k?gold:'#a5e6da',ink,2)+txt(62+92*i,114-26/v**2,fix2(1/v**2)+'倍',14)+txt(62+92*i,145,['悬臂','两铰','固铰','两固'][i],15)+txt(62+92*i,167,'μ='+v,14)).join(''),
   'μ = '+mu[k]+'，Fcr 为两端铰支时的 '+fix2(p)+' 倍。']
 }],
// 通信原理
 communication1:[4,'符号与比特',3,'每秒 2000 个等概码元，依次改用二、四、八、十六进制。每格代表一个码元。',k=>{
  const bits=k+1;
  return [txt(200,25,2**bits+' 进制，每码元 '+bits+' bit',17)+cells(Array.from({length:4},(_,i)=>(i%2**bits).toString(2).padStart(bits,'0')),0,88)+txt(200,150,'2 kBaud → '+2*bits+' kb/s',19,green),
   '位速率 = 2000 × log₂'+2**bits+' = '+2000*bits+' bit/s。']
 }],
 communication2:[3,'信道容量',6,'带宽固定为 3 kHz，拖动线性信噪比。每当 1 + S/N 翻倍，容量增加 3 kb/s。',k=>{
  const x=i=>44+2.5*(2**(i+1)-1),y=i=>146-18*i;
  return [path('M44 16V164H375','none',ink,2)+path('M44 164'+rowOf(127,i=>'L'+(44+2.5*(i+1))+' '+(164-18*Math.log2(i+2))),'none',green,3)+circ(x(k),y(k),6,gold,ink,2)+txt(200,18,'C = '+3*(k+1)+' kb/s',16)+txt(19,45,'C',16)+txt(355,182,'S/N',14),
   'S/N = '+(2**(k+1)-1)+'，C = 3 × log₂'+2**(k+1)+' = '+3*(k+1)+' kb/s。']
 }],
 communication3:[4,'时分复用帧',5,'每路每帧送 8 位，每秒 8000 帧。黄色是每帧只加一次的同步位。',k=>{
  const n=k+1,w=336/(8*n+1);
  return [txt(200,30,'每帧 '+n+' 路语音 + 1 位同步',17)+rect(32,60,w,48,1,gold,ink,1.5)+rowOf(n,i=>rect(32+(1+8*i)*w,60,8*w,48,2,i%2?blue:'#a5e6da',ink,1.5)+txt(32+(5+8*i)*w,90,'路'+(i+1),14))+txt(200,149,'帧长 '+(8*n+1)+' bit',17),
   '每秒 '+(8*n+1)+' × 8000 = '+(8*n+1)*8+' kb/s，其中同步开销始终为 8 kb/s。']
 }],
 communication4:[1,'AMI 波形',7,'逐位读入 10110011。遇到 1 才翻转下一次脉冲的极性。',k=>{
  const bits='10110011',x=i=>44+42*i;
  let sign=1;
  const trace=rowOf(k+1,i=>{
   const v=bits[i]==='1'?sign:0;
   if(v)sign=-sign;
   return (i?'L':'M')+x(i)+' '+(108-v*42)+'h42'
  });
  return [rect(x(k),8,42,157,6,'#fff0ac','none',0)+rowOf(8,i=>txt(x(i)+21,30,bits[i],16)+path('M'+x(i)+' 49V164','none','#aec7bb',1))+path('M44 108H380','none',ink,1)+txt(20,72,'+',16)+txt(20,114,'0',16)+txt(20,156,'−',16)+path(trace,'none',green,4),
   '第 '+(k+1)+' 位为 '+bits[k]+'，电平为 '+(bits[k]==='0'?'0':sign<0?'＋A':'−A')+'。下一次遇到 1 时输出 '+(sign>0?'＋A':'−A')+'。']
 }],
 communication5:[1,'QPSK 星座',3,'按 10、11、00、01 分组发送。箭头指向当前码元，角度从 I 轴正向逆时针量起。',k=>{
  const i=[3,2,0,1][k],a=j=>Math.PI/4+j*Math.PI/2,dx=j=>70*Math.cos(a(j)),dy=j=>-70*Math.sin(a(j));
  return [path('M65 93H335M200 9V177','none',ink,1.5)+txt(346,98,'I',16)+txt(217,18,'Q',16)+circ(200,93,70,'none','#a4cbbd',2)+vectors(200,93,dx(i),dy(i))+rowOf(4,j=>circ(200+dx(j),93+dy(j),8,i===j?gold:'white',ink,2)+txt(200+1.62*dx(j),99+dy(j),['00','01','11','10'][j],17)),
   '第 '+(k+1)+' 组 '+['10','11','00','01'][k]+' → '+(45+90*i)+'°。']
 }],
 communication6:[5,'汉明码定位',7,'原码 0110011。从左向右编号。选择一个位置翻转，检查哪几个偶校验组报错。',k=>{
  const bits=[0,1,1,0,0,1,1];
  if(k)bits[k-1]^=1;
  const s=[4,2,1].map(p=>bits.reduce((v,b,j)=>v^((j+1)&p?b:0),0));
  return [rowOf(7,i=>txt(200+(i-3)*370/7,25,i+1,14))+cells(bits,k-1,62)+rowOf(3,i=>rect(44+i*107,111,98,44,8,s[i]?red:'#a5e6da',ink,2)+txt(93+i*107,139,'组 '+[4,2,1][i]+' = '+s[i],16)),
   's₄s₂s₁ = '+s.join('')+'，'+(k?'第 '+parseInt(s.join(''),2)+' 位出错，翻回即可。':'全部通过，本次没有引入错误。')]
 }],
};
const [workUnit,workLabel,workMax,workTask,workDraw]=
 (typeof courseWorkshops==='undefined' ? workshops : courseWorkshops)[workshopKey];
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
