// 章节互动独立于答案和成绩，重来仅重置本节。
const studioKey=document.body.dataset.subject+chapter;
function studyFigure(i){
 const tip='<div class="formula"><b>'+topics[i].formula+'</b></div>';
 return tip+(i===labSlot-1?hands(studioTitle,'<div id="studio"></div>'):'')
}
const studio=(()=>{
 const labs={};
 const add=(key,title,draw)=>labs[key]={title,draw};
 const btn=(s,i)=>'<button type="button" data-i="'+i+'">'+s+'</button>';
 const pad=s=>'<div class="tilebox">'+s+'</div>';
 const report=s=>'<div class="resultbox" role="status">'+s+'</div>';
 const pick=(root,f)=>root.onclick=e=>{const b=e.target.closest('button[data-i]');if(b)f(+b.dataset.i)};
 function shuffle(a){
  const b=a.slice();
  for(let k=b.length-1;k>0;k--){let i=Math.floor(Math.random()*(k+1));[b[k],b[i]]=[b[i],b[k]]}
  if(b.length>1&&b.every((v,i)=>v===a[i]))b.push(b.shift());
  return b
 }
 function order(key,title,words,note){
  const steps=words.split(' ');
  add(key,title,r=>{
   let n=0,ids=shuffle(steps.map((s,i)=>i));
   function draw(msg=''){
    r.innerHTML='<p>按顺序点卡片，接好整条路线。</p>'+report(steps.slice(0,n).join(' → ')||'起点 · 0 / '+steps.length)+pad(ids.filter(i=>i>=n).map(i=>btn(steps[i],i)).join(''))+report(n===steps.length?'完成！'+note:msg||'先找第一步。');
   }
   draw();pick(r,i=>{if(i===n){n++;draw('接对了！下一步呢？')}else draw('这张放早了。'+note)})
  })
 }
 function sort(key,title,sets,note){
  const groups=sets.split('|').map(s=>s.split(' '));
  add(key,title,r=>{
   let stack=shuffle(groups.flatMap(([g,...xs],i)=>xs.map(x=>[x,i]))),n=0;
   function draw(msg=''){
    r.innerHTML='<p>把卡片放入对应栏，点栏名即可。'+n+' / '+stack.length+'</p>'+report(stack[n]?.[0]||'全部归位！')+pad(groups.map(([g],i)=>btn(g,i)).join(''))+groups.map(([g],i)=>'<div class="bin"><b>'+g+'</b>　'+stack.slice(0,n).filter(a=>a[1]===i).map(a=>a[0]).join(' · ')+'</div>').join('')+report(n===stack.length?note:msg||'看清卡片里的关键词。')
   }
   draw();pick(r,i=>{if(!stack[n])return;if(stack[n][1]===i){n++;draw('归类正确。')}else draw('再想一想。'+note)})
  })
 }
 function model(key,title,goal,fields,view){
  add(key,title,r=>{
   r.innerHTML='<p>'+goal+'</p>'+fields.map(([s,...f],i)=>'<label>'+s+(typeof f[0]==='string'?'<select>'+f.map((v,j)=>'<option value="'+j+'">'+v+'</option>').join('')+'</select>':'<output></output><input type="range" min="'+f[0]+'" max="'+f[1]+'" value="'+f[2]+'" step="'+(f[3]||1)+'">')+'</label>').join('')+report('');
   function draw(){
    const values=[...r.querySelectorAll('input,select')].map(a=>{if(a.tagName==='INPUT')a.previousElementSibling.textContent=a.value;return +a.value});
    r.lastChild.innerHTML=view(...values)
   }
   r.oninput=draw;draw()
  })
 }
 const bar=(p,s)=>'<div class="meter"><div style="width:'+Math.max(0,Math.min(100,p))+'%"></div></div>'+s;
 const fmt=x=>+x.toFixed(2);
 const chart=(content,label)=>'<svg role="img" aria-label="'+label+'" viewBox="0 0 300 166">'+content+'</svg>';
 const graph=(fn,x,y)=>chart('<path d="M20 8V146H294" fill="none" stroke="#344"/><polyline fill="none" stroke="#087964" stroke-width="3" points="'+Array.from({length:101},(_,i)=>(20+2.65*i)+','+(146-130*fn(i/100))).join(' ')+'"/><circle cx="'+(20+265*x)+'" cy="'+(146-130*y)+'" r="6" fill="#db6038"/>','绿色曲线与橙色当前值');

 sort('marx1','桥梁设计室','物质 河床 地基 桥面|意识 设计构想 审美判断 施工设想','判断能否独立于意识存在。');
 order('marx2','验证食堂排队方案','记录各窗口队长 归纳拥堵规律 提出分流方案 实地试行 检验原有判断','从实践到认识，再回到实践。');
 sort('marx3','生产现场','生产力 机器 劳动技能|生产关系 生产资料所有制 产品分配关系|上层建筑 法律制度 国家机构','能生产什么、人与人的经济关系、制度观念分开看。');
 model('marx4','拆解工作日','调整两段时间，观察剩余价值率。蓝绿色表示必要劳动。',[['必要劳动（小时）',2,6,4],['剩余劳动（小时）',1,6,4]],(a,b)=>bar(100*a/(a+b),'工作日 '+(a+b)+' 小时。剩余价值率 = '+b+' ÷ '+a+' × 100% = '+fmt(100*b/a)+'%。'));
 sort('marx5','跨国企业账本','商品输出 出口鞋子 出口汽车|资本输出 海外建厂 对外贷款','看流出去的是商品还是用于增值的资本。');
 order('marx6','思想史时间线','空想社会主义早期代表莫尔 《共产党宣言》发表 巴黎公社 十月革命','1516 → 1848 → 1871 → 1917。');
 const chronology=[
 ['早期探索','第一次鸦片战争爆发 太平天国运动兴起 洋务运动兴起 甲午战争爆发 戊戌变法','1840、1851、19世纪60年代、1894、1898'],
 ['还原辛亥时间轴','兴中会成立 同盟会成立 武昌起义 南京临时政府成立 临时约法公布','1894、1905、1911年10月、1912年1月、1912年3月'],
 ['转折与探索','五四运动 中共一大 国民党一大 北伐战争开始 南昌起义','1919、1921、1924、1926、1927'],
 ['全民族抗战','九一八事变 西安事变 七七事变 百团大战 日本签署投降书','1931、1936、1937、1940、1945'],
 ['从解放到建设','重庆谈判 辽沈战役开始 北平和平解放 新中国成立 一五计划开始','1945、1948、1949年1月、1949年10月、1953'],
 ['改革开放','十一届三中全会召开 深圳经济特区设立 南方谈话 中国加入世贸组织 党的十八大召开','1978、1980、1992、2001、2012']
 ];
 chronology.forEach(([t,w,n],i)=>order('history'+(i+1),t,w,'年份线索：'+n+'。'));
 sort('ethics1','我为什么读大学','人生目的 想成为乡村教师 立志改善家乡教育|人生态度 遇到挫折迎难而上 乐观面对竞赛失利|人生价值 学生通过辅导取得进步 志愿服务中能力提升','为什么活、怎样对待生活、意义和贡献分别对应三类。');
 sort('ethics2','目标规划板','理想 未来当教师 成为设计师|行动 坚持每日练习 主动参加支教','理想指向未来，实践把它落到现在。');
 sort('ethics3','精神坐标','民族精神的核心 爱国主义|时代精神的核心 改革创新','民族精神看爱国，时代精神看创新。');
 sort('ethics4','价值观分组','国家 富强 民主 文明 和谐|社会 自由 平等 公正 法治|个人 爱国 敬业 诚信 友善','国家看目标，社会看取向，个人看准则。');
 sort('ethics5','校园道德地图','社会公德 公交让座 排队购票|职业道德 教师公正评分 医生保护患者隐私|家庭美德 赡养父母 家庭成员互相关爱','根据公共生活、职业岗位和家庭关系区分。');
 sort('ethics6','权利义务对照','权利 通信自由 批评建议权|义务 依法纳税 遵守宪法法律|两者兼有 受教育 劳动','受教育和劳动兼有两种属性。');
 sort('mao1','活的灵魂','实事求是 调研后修订计划 按客观条件决策|群众路线 听取群众意见 把集中后的意见带回群众|独立自主 立足本国实际走自己的路 自力更生','看依据、力量来源和立足点。');
 sort('mao2','三大法宝','统一战线 团结同盟力量|武装斗争 革命斗争的主要形式|党的建设 思想建设 组织建设 作风建设','区分团结力量、斗争形式与自身建设。');
 sort('mao3','拼出一化三改','一化 社会主义工业化|三改 农业改造 手工业改造 资本主义工商业改造','一化对应生产力发展，三改对应生产关系变革。');
 order('mao4','探索历程','《论十大关系》发表 中共八大召开 《关于正确处理人民内部矛盾的问题》讲话','1956年4月、1956年9月、1957年2月。');
 order('mao5','理论发展时间轴','十一届三中全会 十二大提出建设有中国特色的社会主义 十三大系统阐述初级阶段理论 南方谈话 十四大确立经济体制改革目标','1978、1982、1987、1992年初、1992年10月。');
 sort('mao6','概念连线','三个代表 先进生产力的发展要求 先进文化的前进方向 最广大人民的根本利益|科学发展观 以人为本 全面协调可持续 统筹兼顾','前者回答代表什么，后者关心怎样发展。');

 sort('psychology1','辨认实验变量','自变量 研究者安排的噪声等级 人为设定的灯光亮度|因变量 测得的反应时间 记录的答题正确率|控制变量 各组相同的试卷 各组一样的时限','找出主动改变、测量结果、刻意保持一致的条件。');
 add('psychology2','颜色干扰挑战',r=>{
  let n=0,first=0,word,paint;
  const inks=['红','蓝','绿'],palette=['#b9222b','#2549bd','#087456'];
  function draw(msg){
   paint=Math.floor(Math.random()*3);word=(paint+1+Math.floor(Math.random()*2))%3;
   r.innerHTML='<p>读墨水颜色，忽略字义。共 5 次。</p>'+report(n===5?'完成！首次选对 '+first+' 次。自动阅读会干扰颜色判断。':'<b style="font-size:34px;color:'+palette[paint]+'">'+inks[word]+'</b>　'+(n+1)+'/5')+(n===5?'':pad(inks.map(btn).join(''))+report(msg))
  }
  draw('先看颜色。');pick(r,i=>{const ok=i===paint;first+=+ok;n++;draw(ok?'上次正确！':'上一题被字义干扰了，试试下一张。')})
 });
 model('psychology3','差别阈限','假设韦伯常数为 0.05，比较两件物品。',[['原重（克）',100,500,200,20],['增加（克）',1,25,10]],(a,b)=>bar(100*b/(a*.05),'差别阈限约 '+fmt(a*.05)+' 克。'+(b>=a*.05?'达到或超过阈限':'未达阈限')+'，这是教学估算。'));
 model('psychology4','邻近分组','拖动改变相邻点的间隔，看你会把哪些点看作一组。',[['组内距离',6,40,12]],d=>chart(Array.from({length:8},(_,i)=>'<circle cx="'+(24+68*Math.floor(i/2)+d*(i%2))+'" cy="83" r="5" fill="#087964"/>').join(''),'八个圆点')+(d<34?'同一对更近。':d===34?'所有间隔相等。':'原来相邻两组的边界点更近。'));
 add('psychology5','短时记忆挑战',r=>{
  const seq=shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,6);
  let recalled=[];
  r.innerHTML='<p>记住这 6 位数字，再遮住它们，按原顺序点数字。</p>'+report(seq.join('　'))+pad(btn('遮住数字',10));
  pick(r,i=>{
   if(i<10)recalled.push(i);
   const end=recalled.length===6;
   r.innerHTML=report('回忆　'+recalled.join(' ')+' ▫'.repeat(6-recalled.length))+(end?report('原序　'+seq.join(' ')+'<br>同位置答对 '+seq.filter((x,i)=>recalled[i]===x).length+' / 6。重来时试试每三位分一组。'):pad(Array.from({length:10},(_,j)=>btn(j,j)).join('')))
  })
 });
 sort('psychology6','想象画室','记忆表象 回想故乡老屋 回想昨天看过的花|再造想象 根据小说描述想象街道 按图纸想象未建的房间|创造想象 自己构思全新角色 设计原创梦境城市','还原经历、依据描述和自主创造要区分。');
 sort('edpsych1','学习支架','独立完成 不用提示就能算对 自己能复述|最近发展区 经教师提示能推理 与同伴合作后能解决|暂时超出 即使充分帮助仍无法完成','最近发展区看有帮助与独立完成的水平之差。');
 model('edpsych2','当一次班主任','学生举手后，试着改变后果和后续频率。按实际效果判断。',[['后果','增加表扬','取消额外练习','增加批评','取消游戏时间'],['此后举手','更多','更少','不变']],(a,b)=>b===2?'频率未改变，暂不能认定起到了强化或惩罚作用。':(a%2?'移除刺激':'增加刺激')+'，行为'+(b?'减少':'增加')+'，按此情境属于'+(a%2?'负':'正')+(b?'惩罚':'强化')+'。正负只指增减。');
 sort('edpsych3','考试后归因','内部可控 复习投入不足 没有及时订正|外部不可控 试卷难度偏高 运气不佳','考查原因的来源以及学生能否控制它。');
 order('edpsych4','动作技能练习','了解动作要领 模仿示范动作 串联局部动作 熟练自动执行','定向、模仿、整合、熟练。');
 sort('edpsych5','复习策略整理','复述 反复朗读 多次抄写|精加工 自编例子 联想旧知识|组织 绘制概念图 列出提纲|元认知 检查理解程度 根据自测调整计划','区分重复、补充联系、组织结构和自我监控。');
 sort('edpsych6','班级公约','依从 怕扣分才遵守|认同 因敬佩榜样而效仿|内化 真心认可规则且无人监督也遵守','外部压力、榜样吸引、自身价值观。');

 sort('criminal1','管辖依据','属地 行为发生在我国境内 结果发生在我国境内|属人 依据行为人中国国籍|保护 依据受侵害的我国法益且符合法定条件','看题干强调的是地点、国籍还是保护对象。');
 sort('criminal2','罪过辨析','直接故意 明知并希望危害结果|间接故意 明知可能发生仍放任|过于自信 已预见但轻信能避免|疏忽大意 应当且能够预见却未预见','先判断是否预见，再看意志态度。');
 sort('criminal3','案情分拣','正当防卫 针对正在进行的不法侵害 针对不法侵害人本人|紧急避险 不得已牺牲较小合法权益 可能面对自然危险','这里只区分典型线索，仍要结合其他法定条件。');
 model('criminal4','推演案件进程','设财产犯罪尚未既遂且行为尚未实行完毕。改变停止条件。',[['进程','为犯罪创造条件但未着手','已经着手实行'],['原因','因外部障碍被迫停止','能够继续却自愿彻底放弃']],(a,b)=>b?'自动放弃 → 犯罪中止（第24条）。中止也可能发生在预备阶段。':a?'已着手但意志以外原因未得逞 → 犯罪未遂（第23条）。':'仍在预备阶段，因外因停下 → 犯罪预备（第22条）。');
 sort('criminal5','共同犯罪角色','主犯 在共同犯罪中起主要作用 组织领导犯罪集团|从犯 起辅助作用 起次要作用','按实际作用区分，不能只看是否到场。');
 sort('criminal6','刑罚清单','主刑 管制 拘役 有期徒刑 无期徒刑|附加刑 罚金 剥夺政治权利 没收财产','罚金是刑罚，注意和行政罚款区分。');
 sort('civil1','民事权利分类','人格权 姓名权 隐私权|财产权 所有权 债权','区分人格利益与财产利益。');
 model('civil2','判断行为能力','假设辨认能力与年龄相称，改变年龄和生活来源。',[['周岁',5,20,16],['主要生活来源','家庭供养','本人劳动收入']],(a,b)=>a<8?'不满8周岁，无民事行为能力。':a>=18?'已成年，完全民事行为能力。':a>=16&&b?'年满16且以自己的劳动收入为主要生活来源，视为完全民事行为能力人。':'限制民事行为能力。');
 model('civil3','校园交易效力','假设本人独立实施、未获事先同意，其他有效要件具备。切换事实看结论。',[['当事人','12岁学生','7岁学生','20岁完全行为能力人'],['交易','购买超出其认知能力的设备','接受无负担赠与','购买普通铅笔'],['法定代理人','未表态，尚在催告期','明确追认','明确拒绝']],(a,b,c)=>a===1?'无民事行为能力人独立实施的行为无效（第144条）。':a===2?'完全民事行为能力人可独立实施。':b?'纯获利益或与年龄、智力相适应，有效（第145条）。':['效力待定，须看是否追认。','追认后有效。','拒绝追认，确定不生效。'][c]+'（第145条）');
 model('civil4','代买课本','甲以乙名义订书，其他要件均满足。',[['授权','代理权限内','无权且无可信权利外观','符合表见代理全部要件'],['乙的态度','拒绝追认','明确追认']],(a,b)=>a===0?'有权代理，后果归乙。':a===2?'表见代理有效，乙不能仅以未授权否认效力。':b?'经乙追认，对乙有效。':'未经追认，对乙不发生效力。');
 sort('civil5','请求方式','停止侵害 要求停止持续噪声侵扰 要求停止盗用照片|返还财产 取回被无权占有的自行车|赔偿损失 请求补偿维修费','同一纠纷可结合条件提出多种请求。');
 sort('civil6','时间轴事件','中断 权利人向义务人请求履行 义务人同意履行 提起诉讼|中止 最后六个月因不可抗力不能行使请求权','中断重算，中止看障碍消除后六个月。');
 sort('jurisprudence1','辨认规范','法律 全国人大制定的基本法律 国务院制定的行政法规|社会规范中的非法律规范 班级公约 家庭用餐礼仪','看制定主体、权限与程序。');
 sort('jurisprudence2','价值天平','秩序 维持通行规则稳定|自由 保障自主选择|正义 同类情况平等对待|效率 降低办事成本','辨认材料重点追求的目标。');
 order('jurisprudence3','规范位阶 · 由高到低','宪法 法律 行政法规 部门规章','按一般效力位阶从高到低排列。');
 sort('jurisprudence4','法律关系拆解','主体 买受人 出卖人|客体 交易所涉商品 支付价款的行为|内容 请求交货的权利 支付价款的义务','找当事人、指向对象、权利义务。');
 sort('jurisprudence5','责任分类','民事责任 支付违约金 赔偿民事损失|行政责任 行政罚款 吊销许可证|刑事责任 罚金 拘役','罚金和罚款所在部门法不同。');
 sort('jurisprudence6','解释方法工作台','文义 参考词典中的通常含义|体系 结合相邻条文理解术语|目的 从保护消费者的立法宗旨出发|历史 查阅立法时的草案说明','看解释者主要借助字词、规范体系、宗旨还是历史资料。');

 // 可键盘操作的图示，编号与下方按钮对应
 function explore(key,title,outline,items){
  add(key,title,r=>{
   function show(i){
    const dots=items.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="10" fill="'+(i===j?'#ffda55':'white')+'" stroke="#192f37"/><text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="12">'+(j+1)+'</text>').join('');
    r.innerHTML='<p>点图中的编号或下方名称，辨认结构与功能。</p><div class="map">'+chart(outline+dots,title)+'<div class="pins">'+items.map(([x,y,s],j)=>'<button aria-label="'+s+'" data-i="'+j+'" style="left:'+x/3+'%;top:'+y/1.66+'%"></button>').join('')+'</div></div>'+pad(items.map((v,j)=>btn((j+1)+' '+v[2],j)).join(''))+report(items[i][2]+' · '+items[i][3])
   }
   show(0);pick(r,show)
  })
 }
 explore('anatomy1','滑膜关节剖面','<g stroke="#354f61" stroke-width="2"><rect x="98" y="25" width="104" height="117" rx="45" fill="#abe8f5"/><path fill="#fff0cc" d="M127 4V25Q78 74 150 69Q222 74 173 25V4M127 162V135Q78 85 150 93Q222 85 173 135V162"/><path d="M115 65Q150 80 185 65M115 97Q150 82 185 97" stroke="#49a78e" stroke-width="7" fill="none"/></g>',[[113,62,'关节软骨','覆盖关节面，减轻摩擦。'],[150,81,'关节腔','密闭的腔隙，含少量滑液。'],[202,81,'关节囊','包围关节，外层为纤维膜。']]);
 order('anatomy2','食物的旅程','口腔 咽 食管 胃 十二指肠 空肠 回肠 盲肠 结肠 直肠','小肠分十二指肠、空肠、回肠。');
 order('anatomy3','空气到达肺泡','鼻腔 咽 喉 气管 主支气管 细支气管 肺泡','先经过上呼吸道，再进入逐级分支的气道。');
 order('anatomy4','血液循环接力','腔静脉 右心房 三尖瓣 右心室 肺动脉瓣 肺动脉 肺毛细血管 肺静脉 左心房 二尖瓣 左心室 主动脉瓣 主动脉','右心去肺，左心去全身。房室瓣右三左二。');
 order('anatomy5','声音传导顺序','外耳道 鼓膜 锤骨 砧骨 镫骨 前庭窗','三块听小骨从外到内为锤、砧、镫。');
 order('anatomy6','反射弧','感受器 传入神经 神经中枢 传出神经 效应器','传入和传出以中枢为参照。');
 sort('biochem1','蛋白质层级','一级 氨基酸排列顺序|二级 α螺旋 β折叠|三级 单条链的整体空间构象|四级 多亚基组合','先看顺序，再看局部、整链、多链。');
 model('biochem2','碱基账本','只考虑完整互补配对的双链 DNA。',[['A 占比（%）',0,50,22]],a=>bar(2*a,'A = T = '+a+'%，G = C = '+(50-a)+'%。蓝绿色是 A + T。'));
 model('biochem3','酶促曲线','横轴为底物浓度 0–20，纵轴为初速 0–100。试着让初速达到最大速率的一半。',[['底物浓度 [S]',0,20,5],['米氏常数 Km',1,10,5],['最大速率 Vmax',10,100,80]],(s,k,v)=>graph(x=>v*x*20/(k+x*20)/100,s/20,v*s/(k+s)/100)+'v = '+v+' × '+s+' / ('+k+' + '+s+') = '+fmt(v*s/(k+s))+'。'+(s===k?'刚好半速！':'橙点表示当前初速。'));
 order('biochem4','糖酵解关键节点','葡萄糖 葡萄糖-6-磷酸 果糖-6-磷酸 果糖-1,6-二磷酸 甘油醛-3-磷酸 磷酸烯醇式丙酮酸 丙酮酸','按碳流向排列，图中省略部分中间产物。');
 order('biochem5','呼吸链电子路线','NADH 复合体Ⅰ 辅酶Q 复合体Ⅲ 细胞色素c 复合体Ⅳ 氧','复合体Ⅱ是另一入口，不串在Ⅰ后。');
 sort('biochem6','氮的归宿','转氨 氨基转给受体酮酸 通常不直接释放游离氨|氧化脱氨 谷氨酸氧化放出氨|尿素循环 主要在肝合成尿素','区分氨基转移、游离氨产生和最终处理。');
 sort('cell1','跨膜运输','简单扩散 氧气顺梯度通过脂双层|易化扩散 经通道顺电化学梯度移动|主动运输 钠钾泵转运 钠葡萄糖同向转运','看是否借助蛋白以及是否需要能量驱动。');
 sort('cell2','骨架配对','微管 纺锤体 纤毛轴丝|微丝 肌动蛋白 收缩环|中间丝 角蛋白 核纤层蛋白','微管参与运输和分离，微丝参与收缩，中间丝支撑。');

 explore('cell3','细胞内部地图','<g stroke-width="3" stroke="#37565a"><ellipse cx="150" cy="83" rx="136" ry="75" fill="#d6f2e8"/><circle cx="114" cy="86" r="43" fill="#c7b5ef"/><path d="M64 50Q48 105 79 128M54 46Q36 106 70 136" fill="none" stroke="#1c907c" stroke-width="6"/><ellipse cx="211" cy="55" rx="37" ry="19" fill="#ffd16d"/><path d="M187 48l9 13 10-12 12 12 12-13M177 95q28 20 58 0M177 104q28 20 58 0M177 113q28 20 58 0" fill="none"/></g>',[[113,83,'细胞核','双层核膜包围，主要遗传信息储存在这里。'],[53,91,'内质网','分泌蛋白在粗面内质网上的核糖体合成并进入内质网。'],[208,110,'高尔基体','进一步加工、分拣并发出货物。'],[210,53,'线粒体','内膜是氧化磷酸化的主要场所。'],[270,50,'细胞膜','将细胞与外界分隔，选择性地交换物质。']]);
 order('cell4','染色质包装','DNA双螺旋 绕组蛋白形成核小体 更高层次折叠 分裂期高度凝缩染色体','遗传信息不因包装而改变。');
 order('cell5','信号传递','配体与膜受体结合 受体活化 胞内信号传递 靶蛋白活性改变 产生细胞应答','从膜上接收信号到胞内响应。');
 model('cell6','跟踪分裂','以二倍体细胞有丝分裂为例，按每个细胞计数。',[['时期','G1','S期结束','中期','后期','胞质分裂完成后']],k=>bar([50,100,100,100,50][k],'核 DNA 量 '+[2,4,4,4,2][k]+'C，染色体数 '+[2,2,2,4,2][k]+'n。'+['尚未复制。','DNA 加倍，着丝粒未分裂。','姐妹染色单体仍相连。','着丝粒分裂，此时仍是一个细胞。','按每个子细胞计算。'][k]));
 model('cpp1','观察整除','看两个正整数做除法，切换类型。',[['分子',1,21,7],['分母',1,10,2],['类型','int / int','double / int']],(a,b,d)=>'<code>'+(d?a+'.0':a)+' / '+b+' → '+(d?+(a/b).toFixed(5):Math.trunc(a/b))+'</code><br>'+(d?'按浮点数相除，显示值已取近似。':'整数相除向零截断。'));
 add('cpp2','单步运行循环',r=>{
  let i=1,s=0;
  function show(){
   r.innerHTML='<p>每点一次，执行一轮并更新 i。先猜 sum 的值。</p><pre>int sum = 0;\nfor (int i=1; i&lt;=5; ++i)\n    sum += i;</pre>'+report('sum = '+s+'　'+(i>5?'i = 6 时条件为假，循环结束。':'下一轮 i = '+i+'，将加上 '+i))+bar(100*s/15,'')+(i<=5?pad(btn('执行一轮',0)):'')
  }
  show();pick(r,()=>{s+=i++;show()})
 });
 model('cpp3','按下标取值','移动下标，观察数组元素。',[['下标 i',0,5,0]],i=>pad([7,3,8,1,4].map((n,j)=>'<b class="'+(i===j?'lit':'')+'">'+n+'</b>').join(''))+(i===5?'下标越界，不能读取！':'a['+i+'] = '+[7,3,8,1,4][i]));
 model('cpp4','指针指向谁','让 p 指向 x 或 y，再通过 *p 赋值。初值 x=1，y=2。',[['p 的值','&amp;x','&amp;y'],['写入 *p',3,12,7]],(p,v)=>'<code>*p = '+v+';</code>　x = '+(p?1:v)+'，y = '+(p?v:2)+'。只修改指向的对象。');
 order('cpp5','对象生命周期','进入代码块 构造局部对象a 构造局部对象b 析构b 析构a','按声明先后构造，出作用域时顺序相反。');
 model('cpp6','虚函数分派','Base* p 指向 Derived 对象，两个类都有同签名的 show。',[['基类声明','普通成员函数','virtual 函数']],a=>'<code>p-&gt;show() → '+(a?'Derived':'Base')+'::show()</code><br>'+(a?'虚调用按动态类型。':'普通成员调用看静态类型。'));

 model('ml1','分类器成绩单','观察误报和漏报分别影响哪个指标。',[['真阳性 TP',1,50,30],['假阳性 FP',0,50,5],['假阴性 FN',0,50,10]],(a,b,c)=>'精确率 '+fmt(a/(a+b))+'，召回率 '+fmt(a/(a+c))+'，F1 = '+fmt(2*a/(2*a+b+c))+'。误报增加会拉低精确率。');
 model('ml2','移动判别阈值','绿线是 sigmoid(z)，橙点是当前样本。',[['得分 z',-5,5,1,.1],['阈值',.1,.9,.5,.1]],(z,t)=>{const f=x=>1/(1+Math.exp(-x));return graph(x=>f(10*x-5),(z+5)/10,f(z))+'概率约 '+fmt(f(z))+'，按未舍入值判为'+(f(z)>=t?'正类':'负类')+'。'});
 model('ml3','寻找树的切分点','按特征从小到大排列 6 个样本，移动分界让两侧尽量纯。',[['左侧样本数',1,5,2]],n=>{const a=['红','红','红','蓝','蓝','蓝'];return a.slice(0,n).join(' ')+' ｜ '+a.slice(n).join(' ')+'<br>加权基尼不纯度 = '+fmt(Math.abs(3-n)/Math.max(n,6-n))+'。两边各自只有一种颜色时为零。'});
 model('ml4','三棵树投票','改变每棵树的选择，观察多数投票。',[1,2,3].map(i=>['树 '+i,'甲','乙']),(a,b,c)=>'甲 '+(3-a-b-c)+' 票，乙 '+(a+b+c)+' 票，集成结果为'+(a+b+c>=2?'乙':'甲')+'。');
 model('ml5','最大间隔','负类最近点在 2，正类最近点在 8。把垂直分界线放在两点之间。',[['分界线 x',2,8,3,.5]],x=>chart('<circle cx="72" cy="83" r="8" fill="#ca522e"/><circle cx="228" cy="83" r="8" fill="#176da5"/><path d="M'+(20+26*x)+' 15v136" stroke="#263b43" stroke-width="3"/>','两点之间的分界线')+'到最近点的距离为 '+Math.min(8-x,x-2)+'。'+(x===5?'已达到最大值！':'试着平衡左右间隔。'));
 add('ml6','点一点，分成两簇',r=>{
  let points=[[48,62],[82,96],[110,39],[205,98],[228,66],[170,80]],centers=[[55,55],[238,122]],round=0;
  const color=['#006b61','#ba4323'];
  const dist=(p,c)=>(p[0]-c[0])**2+(p[1]-c[1])**2;
  const group=p=>+(dist(p,centers[0])>dist(p,centers[1]));
  function draw(){
   const dots=points.map(p=>'<circle fill="'+color[group(p)]+'" cx="'+p[0]+'" cy="'+p[1]+'" r="5"/>').join('');
   const marks=centers.map(([x,y],i)=>'<path d="M-8 -8L8 8M-8 8L8 -8" stroke="'+color[i]+'" stroke-width="4" transform="translate('+x+' '+y+')"/>').join('');
   r.innerHTML='<p>点白板添加样本，再更新中心。圆点按最近的叉号自动分组。</p>'+chart(dots+marks,'两簇样本，点击加入新点')+pad(btn('更新一次中心',1)+btn('随机加点',0))+report('更新 '+round+' 次 · 绿 '+points.filter(p=>!group(p)).length+' 个，橙 '+points.filter(group).length+' 个。每个新中心是所在组坐标的均值。');
   r.querySelector('svg').onclick=e=>{const b=e.currentTarget.getBoundingClientRect();points.push([(e.clientX-b.left)*300/b.width,(e.clientY-b.top)*166/b.height]);draw()}
  }
  draw();pick(r,i=>{
   if(!i)points.push([15+Math.random()*270,15+Math.random()*136]);
   else{centers=centers.map((c,j)=>{const a=points.filter(p=>group(p)===j);return a.length?[0,1].map(k=>a.reduce((s,p)=>s+p[k],0)/a.length):c});round++}
   draw()
  })
 });

 model('gametheory1','读取支付矩阵','两人选择见面地点。行是甲，列是乙，收益先甲后乙。',[['甲','图书馆','食堂'],['乙','图书馆','食堂']],(a,b)=>'选中第 '+(a+1)+' 行、第 '+(b+1)+' 列 → '+(a!==b?'(0, 0)，两人错过。':a?'(1, 2)，乙更满意。':'(2, 1)，甲更满意。'));
 add('gametheory2','两家店的价格战',r=>{
  let a=0,b=0;
  function draw(){
   r.innerHTML='<p>点一个格子，替两家店选择价格。行是甲，列是乙。收益按甲、乙排列，找双方都不想单独变价的格子。</p><div class="pay"><b>甲 ＼ 乙</b><b>原价</b><b>降价</b><b>原价</b>'+btn('3，3',0)+btn('0，5',1)+'<b>降价</b>'+btn('5，0',2)+btn('1，1',3)+'</div>'+report((a?'甲维持当前策略。':'甲单独降价可从 '+(b?'0 到 1':'3 到 5')+'。')+(b?'乙维持当前策略。':'乙单独降价可获益。')+(a&&b?'这是纳什均衡，但双方同时维持原价时各得 3。':'再找找双方的最佳反应。'));
   r.querySelector('[data-i="'+(2*a+b)+'"]').classList.add('lit')
  }
  draw();pick(r,i=>{a=i>>1;b=i%2;draw()})
 });
 model('gametheory3','猜硬币','乙出正面的概率为 p。甲猜对得 1，错扣 1。',[['正面概率（%）',0,100,30]],p=>'猜正面期望 '+fmt((p-50)/50)+'，猜反面期望 '+fmt((50-p)/50)+'。'+(p===50?'两策略无差异。':'试着让甲无差异。'));
 model('gametheory4','逆向归纳','甲先决定进入（不进得 0），进入后乙可接纳（双方各得 2），或竞争（甲得 −1）。',[['乙选择竞争的收益',-2,5,1]],v=>v===2?'乙无差异，须分别讨论两种后续选择。':v>2?'乙会竞争，甲预见 −1 小于 0，选择不进入。':'乙会接纳，甲预见 2 大于 0，选择进入。');
 model('gametheory5','隐藏类型','对手强时挑战得 −3，弱时得 2，不挑战得 0。',[['对手是强型的概率（%）',0,100,25]],p=>'挑战期望 = '+fmt(2-p*.05)+'。'+(p===40?'与不挑战等价。':p<40?'挑战更好。':'不挑战更好。'));
 model('gametheory6','信号与后验','高型发信号概率为 80%，低型为 20%。',[['高型先验（%）',0,100,50]],p=>bar(400*p/(100+3*p),'收到信号后，高型概率为 '+fmt(400*p/(100+3*p))+'%。分母包含两种类型发出信号的概率。'));
 return labs[studioKey]
})();
const studioTitle=studio.title;
function resetHands(){
 const root=el('studio');
 root.onclick=null;root.oninput=null;studio.draw(root)
}
document.addEventListener('DOMContentLoaded',resetHands,{once:true});

// 先读步骤再遮住回想，错序时保留已经拼好的内容。
document.addEventListener('DOMContentLoaded',()=>{
 const place=document.querySelector('.guided .paper');
 if(['marx','ethics','mao','history','psychology','edpsych','criminal','civil','jurisprudence'].includes(document.body.dataset.subject)){
  document.querySelectorAll('#stage .formula').forEach((box,i)=>{
   const recall=document.createElement('button');
   recall.className='recall-line';
   recall.textContent='遮住要点，试着背';
   const card=box.closest('article'),memory=[box.firstElementChild,card.querySelector('.lead')];
   recall.onclick=()=>{
    const hide=!memory[0].hidden;
    memory.forEach(node=>node.hidden=hide);
    recall.textContent=hide?'想好了，核对答案':'遮住要点，试着背';
   };
   box.append(recall)
  })
 }
 const task=document.createElement('details');
 task.className='rebuild';
 task.innerHTML='<summary>选练 · 凭记忆拼出答题步骤</summary><div></div>';
 place.after(task);
 const panel=task.lastChild,lines=topics[5].guide.steps;
 const pieces=chapter%2?[1,2,0]:[2,0,1];
 let cur=0;
 function draw(m=''){
  panel.innerHTML='<p>按讲解的顺序点选，先说依据，再写结论。此练习不计分。</p>'+lines.slice(0,cur).map((v,i)=>'<p>✓ '+(i+1)+'　'+v+'</p>').join('')+pieces.filter(k=>k>=cur).map(k=>'<button data-step="'+k+'">'+lines[k]+'</button>').join('')+'<p role="status">'+(cur===3?'已拼好！试着不看答案再说一遍。':m)+'</p>'+(cur===3?'<button data-step="-1">再拼一次</button>':'')
 }
 panel.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const k=Number(b.dataset.step);
  if(k===-1){cur=0;pieces.unshift(pieces.pop());draw()}
  else if(k===cur){cur++;draw('这一步对了。')}
  else draw('这一步还需要前面的依据，换一张试试。')
 };
 task.ontoggle=()=>{place.hidden=task.open;place.previousElementSibling.hidden=task.open;place.previousElementSibling.previousElementSibling.hidden=task.open};
 draw();
});
