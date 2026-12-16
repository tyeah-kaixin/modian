// 每章一个独立实验。交互状态只在本页有效，重来时重新创建。
function businessLab(code,ui){
  const {fmt,stats,grid,controls,draggable,frame,calculator,line,dot,label,sea,coral,navy}=ui;
  const money=n=>fmt(n)+' 元';
  const pct=n=>fmt(n*100)+'%';
  const bar=(name,n,max,color=sea)=>'<div class="biz-bar"><span>'+name+'</span><div><i style="width:'+Math.max(0,Math.min(100,100*n/max))+'%;background:'+color+'"></i></div><b>'+fmt(n)+'</b></div>';
  const table=(head,rows)=>'<table class="biz-table"><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  const select=(name,opts)=>'<label>'+name+'<select>'+opts.map((o,i)=>'<option value="'+i+'">'+o+'</option>').join('')+'</select></label>';
  function panel(root,fields,solve,options=''){
    root.innerHTML='<div class="ec-summary" aria-live="polite"></div><div class="biz-chart"></div>'+(options?'<div class="biz-opts">'+options+'</div>':'')+'<div class="ec-controls"></div><p class="ec-result"></p>';
    const picks=[...root.querySelectorAll('select')];
    const ctx=controls(root,fields,(...args)=>{
      const [summary,chart,reading]=solve(...args,...picks.map(p=>+p.value));
      root.querySelector('.ec-summary').innerHTML=summary;
      root.querySelector('.biz-chart').innerHTML=chart;
      root.querySelector('.ec-result').textContent=reading;
    });
    picks.forEach(p=>p.onchange=ctx.draw);
  }

  function samples(root){
    const data=[8,18,24,29,37,46,55,63,72,89];
    const show=frame(root,'十分组频数直方图和十个可拖动样本点','<div class="biz-points">'+data.map((v,i)=>'<button data-id="'+i+'">'+(i+1)+'</button>').join('')+'</div>');
    let active=0;
    const {x,y,plot}=grid(0,100,10,'观测值','频数',5,5);
    function draw(){
      const mean=data.reduce((a,b)=>a+b)/10;
      const v=data.reduce((a,b)=>a+(b-mean)**2,0)/9;
      const d=2.262*Math.sqrt(v/10);
      const bins=Array(10).fill(0);
      data.forEach(z=>bins[Math.min(9,Math.floor(z/10))]++);
      const bars=bins.map((n,i)=>'<rect x="'+(x(i*10)+1)+'" y="'+y(n)+'" width="28" height="'+(190-y(n))+'" fill="#81cfb9"/>').join('');
      const order=data.map((z,i)=>i).filter(i=>i!==active).concat(active);
      const pts=order.map(i=>{
        const at=x(data[i]),h=180-20*(i%3);
        return dot(at,h,6,i===active?'#ffda55':'#fff','pointer-events="none"')+'<circle cx="'+at+'" cy="'+h+'" r="12" fill="transparent" data-grab="'+i+'"/>';
      }).join('');
      show(stats(['均值',fmt(mean)],['样本方差',fmt(v)],['选中点 '+(active+1),data[active]]),
        plot(bars+line(x(mean),34,x(mean),190,coral,2.5,'stroke-dasharray="5 3"'))+pts,
        '红线表示均值，绿柱表示每 10 分一组的频数。'+(v?'假设独立正态抽样，均值的 95% t 区间约为 ['+fmt(mean-d)+'，'+fmt(mean+d)+']，自由度为 9。':'样本方差为零，无法用这组数据作常规 t 推断。'));
      root.querySelectorAll('[data-id]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    }
    const ctx=controls(root,[['选中点的观测值',0,100,1,data[0]]],z=>{data[active]=z;draw()});
    function pick(i){active=i;ctx.sliders[0].value=data[i];ctx.sync();draw();return data[i]}
    root.querySelector('.biz-points').onclick=e=>{if(e.target.dataset.id!==undefined)pick(+e.target.dataset.id)};
    draggable(root,k=>pick(+k),(k,start,dx)=>{ctx.sliders[0].value=start+dx/3;ctx.draw()});
  }

  function manager(root){
    const events=[
      ['周一 · 排班争执','两位员工都认为自己多值了晚班，排班表没有公开。',[
        ['核对工时，一起确定轮班规则',2,0,'用可查的记录和共同规则修复程序公平。'],
        ['先让新人顶班，等月底再谈',-2,1,'眼下有人值班，但公平争议还在。'],
        ['全员一起停工讨论半天',1,-2,'充分表达有价值，还要控制讨论成本。']]],
      ['周三 · 交接失误','客户说换货已获批准，仓库却没有收到通知。',[
        ['同时派两个人各自追单',-1,0,'缺少唯一负责人，重复工作仍可能漏单。'],
        ['指定负责人，建交接单并让仓库确认',1,2,'分工、授权、确认形成反馈闭环。'],
        ['所有事项都等经理亲自签字',0,-1,'集中审批提高一致性，也可能造成瓶颈。']]],
      ['周五 · 绩效奖金','只考核接单量后，退货率上升。',[
        ['翻倍奖励接单冠军',-1,-1,'单一指标使团队忽略服务质量。'],
        ['取消所有奖励也不解释',-2,0,'突然改变奖励会削弱对制度的信任。'],
        ['把有效订单和售后满意度一起纳入考核',1,2,'同时约束数量和质量，并公开口径。']]],
      ['周末 · 临时加单','熟练员工可以独立处理订单，新人还没学会系统。',[
        ['授权熟手处理，安排新人跟班并设置检查点',2,1,'根据能力安排授权，保留必要反馈。'],
        ['全员独立处理，不设检查点',-1,-2,'授权要配合能力与资源。'],
        ['经理自己做完，其他人等待',-1,-1,'短期能控制质量，但容易积压任务。']]]
    ];
    let i=0,trust=5,delivery=5;
    const history=[];
    const meter=()=>stats(['团队信任',trust+'/11'],['交付能力',delivery+'/11']);
    function render(){
      if(i===events.length){
        root.innerHTML=meter()+'<h4>本周复盘</h4>'+history.join('')+'<p class="ec-result">'+(trust>=8&&delivery>=8?'兼顾了信任和交付。试着换一种选择，比较结果。':'回看降分的决定，哪项措施能同时照顾效率和公平？')+'</p>';
        return;
      }
      const [name,desc,choices]=events[i];
      root.innerHTML=meter()+'<div class="ec-receipt"><strong>'+name+'</strong>'+desc+'</div><div class="biz-choices">'+choices.map(([t])=>'<button>'+t+'</button>').join('')+'</div><div class="biz-feedback" role="status"></div>';
      const buttons=root.querySelectorAll('.biz-choices button');
      buttons.forEach((btn,k)=>btn.onclick=()=>{
        const [title,a,b,why]=choices[k];
        trust=Math.max(0,trust+a);delivery=Math.max(0,delivery+b);
        buttons.forEach(x=>x.disabled=true);
        btn.classList.add('marked');
        const sign=n=>n>0?'+'+n:n;
        const item='<p class="ec-result"><b>'+name+'　信任 '+sign(a)+'，交付 '+sign(b)+'</b><br>'+title+'。'+why+'</p>';
        history.push(item);
        root.querySelector('.ec-stats').outerHTML=meter();
        const out=root.querySelector('.biz-feedback');
        out.innerHTML=item+'<button class="btn primary">'+(i===3?'查看复盘':'下一件事 →')+'</button>';
        out.querySelector('button').onclick=()=>{i++;render()};
      });
    }
    render();
  }

  function equipment(root){
    panel(root,[['设备价款',20000,100000,5000,50000,' 元'],['使用年限',2,8,1,5,' 年'],['首年末可收回金额',0,100000,1000,35000,' 元']],(p,n,r)=>{
      const dep=p/n,loss=Math.max(p-dep-r,0),net=p-dep-loss;
      const rows=Array.from({length:n},(_,i)=>{
        const a=i?net/(n-1):dep;
        return [i+1,fmt(a),fmt(i?0:loss),fmt(Math.max(0,net-i*net/(n-1)))];
      });
      return [stats(['首年折旧',fmt(dep)],['减值损失',fmt(loss)],['年末净额',fmt(net)]),
        table(['年次','折旧（元）','减值','年末净额'],rows),
        '购入时借固定资产、贷银行存款各 '+money(p)+'。首年借管理费用、贷累计折旧各 '+money(dep)+'。'+(loss?'另借资产减值损失、贷固定资产减值准备各 '+money(loss)+'，余下年限按新净额折旧。':'可收回金额不低于折旧后账面价值，无须减记。')];
    });
  }
  function budget(root){
    panel(root,[['教育',0,70,1,35,' 亿'],['医疗',0,70,1,30,' 亿'],['交通',0,70,1,25,' 亿'],['财政收入',60,150,5,100,' 亿']],(a,b,c,r)=>{
      const spend=a+b+c+20,gap=spend-r;
      return [stats(['支出（亿）',spend],[gap>0?'赤字（亿）':gap<0?'结余（亿）':'收支平衡',Math.abs(gap)]),
        bar('教育',a,70)+bar('医疗',b,70,navy)+bar('交通',c,70,'#da852d')+bar('其他',20,70,'#778b8a'),
        '固定其他支出 20 亿。'+(gap>0?'若缺口全靠举债，需要新增融资 '+gap+' 亿元。':gap<0?'收入超过支出 '+(-gap)+' 亿元。':'收支刚好相等。')+(a>=30&&b>=25&&c>=15&&gap<=0?' 已满足三项最低预算和收支要求。':' 目标为教育至少 30 亿、医疗 25 亿、交通 15 亿，且不出现赤字。')];
    });
  }

  function tea(root){
    const groups=['学生','上班族','家庭客'],products=['经典奶茶','少糖鲜茶','亲子双杯'],media=['校园社群','写字楼团购','社区试饮'];
    const choices=select('目标客户',groups)+select('主打产品',products)+select('促销渠道',media);
    panel(root,[['每份售价',8,30,1,14,' 元'],['每日推广费',0,500,10,100,' 元']],(p,ad,g,prod,ch)=>{
      const unit=[5,7,10][prod],match=g===prod?1:.68,reach=g===ch?1:.45;
      const visits=[125,105,85][g]+Math.sqrt(ad)*8*reach;
      const q=Math.round(visits*match*Math.min(1,Math.exp(-.105*(p-[11,15,19][g]))));
      const revenue=q*p,cost=q*unit+ad+550,profit=revenue-cost,scale=Math.max(revenue,cost);
      return [stats(['日销（份）',q],['收入（元）',fmt(revenue)],['利润（元）',fmt(profit)]),
        bar('收入',revenue,scale)+bar('总成本',cost,scale,coral),
        '本局假设每份成本 '+unit+' 元，固定开销 550 元。'+(g===prod?'产品匹配目标客群。':'产品不匹配，购买比例打了折扣。')+(g===ch?'渠道触达较好。':'当前渠道只能触达部分目标客群。')+' 利润＝('+p+'−'+unit+')×'+q+'−'+ad+'−550。'];
    },choices);
  }

  function trade(root){
    panel(root,[['甲国需求截距',80,120,5,100],['乙国供给截距',0,30,5,20],['每件进口税',0,60,1,10,' 元']],(a,b,t)=>{
      // 甲国需求 a−P，供给 P。乙国需求 40−P，供给 b＋P。
      const home=a/2,foreign=(40-b)/2,free=(a+b-40)/2;
      const q=Math.max(0,free-t),pa=home-q/2,pb=foreign+q/2;
      const gain=q*q/4,revenue=t*q;
      return [stats(['贸易量',fmt(q)],['进口价',fmt(pa)],['出口价',fmt(pb)]),
        bar('自由贸易',free,70)+bar('征税后',q,70,navy)+table(['相对封闭经济','甲国','乙国'],[['净收益',fmt(gain+revenue),fmt(gain)],['封闭价格',fmt(home),fmt(foreign)]]),
        '甲国需求 '+a+'−P、供给 P，乙国需求 40−P、供给 '+b+'＋P。'+(q?'两国价差等于单位税。甲国税收 '+money(revenue)+' 已计入甲国净收益。':'关税达到阻断贸易的水平，两国恢复各自封闭价格。')+' 全球福利比自由贸易减少 '+money((free-q)**2/2)+'。'];
    });
  }


  function audit(root){
    const docs=[
      ['A01','差旅费 600','4 月 3 日车票 T18，报销单 B01，银行流水 601 已付。','原始报销凭证齐全，与 A03 对照，首次报销保留。'],
      ['A02','销售收入 8,000','4 月 30 日确认收入。合同约定签收时转移控制权，客户 5 月 2 日签收。','应在 5 月确认，4 月提前记录了收入。','收入截止错误'],
      ['A03','差旅费 600','4 月 5 日登记费用，所附车票 T18，报销单 B01，银行流水 601。银行对账单上只有一笔对应扣款。','票号、报销单和付款流水都相同，第二条是重复记录。','重复入账'],
      ['A04','材料采购 3,000','4 月 29 日材料验收入库，按约取得控制权，货款未付。库房有验收单，财务在 5 月 6 日收到发票时才首次记入存货和应付账款。','应补记原材料和应付账款各 3,000 元。','漏记负债'],
      ['A05','预收款 2,500','客户 4 月支付订金，5 月交货。4 月借记银行存款、贷记合同负债。','尚未交付，确认合同负债与题设相符。']
    ];
    const options=['无异常','收入截止错误','漏记负债','重复入账'];
    root.innerHTML=stats(['资料',docs.length+' 份'],['已判断','0 / 5'])+docs.map(([id,name,info])=>'<div class="ec-receipt"><strong>'+id+'　'+name+'</strong>'+info+'<select aria-label="'+id+' 审计判断"><option value="">选择结论</option>'+options.map(o=>'<option>'+o+'</option>').join('')+'</select><div></div></div>').join('')+'<button class="btn primary">核对审计底稿</button><p class="ec-result" role="status">先判断每一笔，注意业务日期和单据编号。</p>';
    const fields=[...root.querySelectorAll('select')],out=root.querySelector('.ec-result');
    function changed(){
      const n=fields.filter(s=>s.value).length;
      root.querySelector('.ec-stats').outerHTML=stats(['资料','5 份'],['已判断',n+' / 5']);
      fields.forEach(s=>s.nextElementSibling.textContent='');
      out.textContent=n===5?'可以核对底稿了。':'还有 '+(5-n)+' 笔待判断。';
    }
    fields.forEach(s=>s.onchange=changed);
    root.querySelector('button').onclick=()=>{
      if(fields.some(s=>!s.value)){changed();fields.find(s=>!s.value).focus();return}
      let score=0;
      fields.forEach((s,i)=>{
        const correct=docs[i][4]||options[0],ok=s.value===correct;
        score+=Number(ok);
        s.nextElementSibling.textContent=(ok?'✓ ':'再查一次 · '+correct+'。')+docs[i][3];
      });
      out.textContent='答对 '+score+' / 5。'+(score===5?'已定位全部三处错报。':'修改判断后可以再次核对。');
    };
  }

  function breakeven(root){
    const show=frame(root,'收入线与总成本线，交点是盈亏平衡点','<div class="ec-legend"><b>绿色 · 收入</b><b>红色 · 总成本</b>黄点 · 保本</div>');
    controls(root,[['售价',6,30,1,20,' 元'],['单位变动成本',2,18,1,10,' 元'],['固定成本',100,3000,100,1000,' 元'],['销量',0,500,5,150,' 件']],(p,v,f,q)=>{
      const b=p>v?f/(p-v):null,span=Math.ceil(Math.max(200,q,(b||0)*1.12)/100)*100;
      const {plot,curve,focus,x,y}=grid(0,span,Math.ceil(Math.max(p*span,f+v*span)/1000),'销量','金额（千元）');
      show(stats(['单位贡献',fmt(p-v)],['保本销量',b?fmt(b):'无法保本'],['利润（元）',fmt((p-v)*q-f)]),
        plot(curve(z=>p*z/1000,sea)+curve(z=>(f+v*z)/1000,coral)+line(x(q),34,x(q),190,navy,1.3,'stroke-dasharray="4 4"')+(b?focus(b,p*b/1000):'')),
        '虚线标记当前销量。收入 '+money(p*q)+'，总成本 '+money(f+q*v)+'。'+(b?'整件销售至少卖 '+Math.ceil(b)+' 件才能不亏。':'单位贡献不为正，增加销量也无法覆盖固定成本。'));
    });
  }

  function factory(root){
    panel(root,[['直接材料',0,12000,100,6000,' 元'],['直接人工',0,8000,100,3000,' 元'],['制造费用',0,5000,100,1500,' 元'],['在产品完工程度',0,100,5,50,'%']],(m,l,h,d)=>{
      const eq=80+40*d/100,conversion=(l+h)/eq,material=m/120,finished=(material+conversion)*80,wip=m+l+h-finished;
      const row=(s,x,y)=>[s,fmt(x),fmt(y)];
      return [stats(['完工单位成本',fmt(material+conversion)],['加工约当量',fmt(eq)]),
        table(['项目（元）','完工 80 件','在产 40 件'],[row('材料',80*material,40*material),row('人工',80*l/eq,40*d/100*l/eq),row('制造费用',80*h/eq,40*d/100*h/eq),row('合计',finished,wip)]),
        '材料按 120 件分配，加工费按 80＋40×'+d+'% 分配。两部分共 '+money(m+l+h)+'。各行独立四舍五入。'];
    });
  }

  function banking(root){
    panel(root,[['初始新增准备金',100,2000,100,1000,' 万'],['法定准备金率',5,100,5,20,'%'],['模拟轮次',1,20,1,5,' 轮']],(a,r,n)=>{
      const rate=r/100,deposit=i=>a*(1-rate)**i;
      const sum=a*(1-(1-rate)**n)/rate;
      const rows=Array.from({length:Math.min(n,5)},(_,i)=>i);
      if(n>5)rows.push(n-1);
      return [stats(['累计存款（万）',fmt(sum)],['理论上限（万）',fmt(a/rate)],['乘数',fmt(1/rate)]),
        table(['轮次','新增存款','留存准备金','可贷出'],rows.map(i=>[i+1,fmt(deposit(i)),fmt(deposit(i)*rate),fmt(deposit(i+1))])),
        '金额单位为万元。'+(n>6?'表中仅列前五轮和最后一轮。':'')+'每轮贷款全部回存、没有额外留存或现金漏损，存款上限包含首笔存款。这是简化的教材模型。'];
    });
  }
  const main={
    statistics2:['拖动样本看分布','左右拖动圆点，或选编号后微调数值。圆点分三行排开，纵向位置不表示频数。',samples],
    management4:['当一周经理','处理四个相连的管理情境。信任和交付分值用于比较本局选择，不代表实际绩效。',manager],
    intermediate4:['设备从购入到减值','模拟上年末现金购入一台行政设备。残值为零，按直线法折旧，首年末测试一次减值，忽略税费。',equipment],
    publicfinance5:['给城市分预算','调整三项支出，让预算达到下方目标。可先保持收入 100 亿元不变。',budget],
    marketing5:['经营校园奶茶店','选择客群、产品和促销渠道，再调价试营业。用虚构的需求模型比较单日利润。',tea],
    trade5:['模拟两国贸易','调整两国供需和进口税。试着找出两国停止交易的最低关税，价格单位为元。',trade],
    audit5:['核对四月账本','翻看这家公司的凭证和入账记录。对五笔业务分别选择判断，再核对原因。忽略税费。',audit],
    managerial4:['寻找盈亏平衡点','固定成本和单位变动成本在实验区间内保持稳定。试着让利润恰好为零。',breakeven],
    cost3:['工厂成本分配','一批产品完工 80 件，另有 40 件在产。无期初在产，开工时一次投料，加工费随进度投入。',factory],
    banking4:['模拟货币创造','假设央行投放形成等额首笔存款和准备金。改变准备金率，观察每一轮可贷出的金额。',banking]
  };
  if(main[code])return [3,...main[code]];

  // 用一组可变参数检验公式，结果按界面精度展示，计算保留原值。
  const slider=(name,max,v,min=0,step=1)=>[name,min,max,step,v];
  const calc=(title,goal,fields,solve)=>[3,title,goal,calculator(fields,solve)];
  const cases=(title,names,examples)=>[3,title,'依次判断三个案例。答错后看提示再选，全部完成后可重做。',root=>{
    let i=0,tries=0;
    function render(){
      const [q,key,explain]=examples[i];
      root.innerHTML=stats(['案例',(i+1)+' / 3'],['尝试次数',tries])+'<p class="ec-receipt">'+q+'</p><div class="biz-choices">'+names.map(n=>'<button>'+n+'</button>').join('')+'</div><div class="biz-feedback" role="status"></div>';
      const buttons=root.querySelectorAll('.biz-choices button'),out=root.querySelector('.biz-feedback');
      buttons.forEach((b,j)=>b.onclick=()=>{
        tries++;
        b.disabled=true;
        root.querySelector('.ec-stats div:last-child b').textContent=tries;
        if(j!==key){out.innerHTML='<p class="ec-result incorrect">再想想。'+explain+'</p>';return}
        b.classList.add('marked');
        buttons.forEach(x=>x.disabled=true);
        out.innerHTML='<p class="ec-result">✓ '+names[key]+'。'+explain+'</p>'+(i===2?'<p>三个案例已完成，共尝试 '+tries+' 次。</p>':'<button class="btn primary">下一题 →</button>');
        if(i<2)out.querySelector('button').onclick=()=>{i++;render()};
      });
    }
    render();
  }];
  const mini={
    statistics1:cases('给问卷数据分类',['分类数据','顺序数据','数值数据'],[
      ['报名表上的专业代码 01、02、03。',0,'数字仅用于区分不同专业。'],['从宿舍走到教室用了多少分钟？',2,'两人的用时可以直接相减。'],['评价分为差、一般、好。',1,'评价有先后，但相邻等级的距离未知。']]),
    statistics3:calc('样本增加多少才够','总体标准差已知为 12，独立正态抽样，双侧置信度 95%。',[slider('样本量',400,100,4)],n=>['样本量变为四倍，标准误才变为原来的一半。',['均值标准误',fmt(12/Math.sqrt(n))],['区间半宽',fmt(1.96*12/Math.sqrt(n))]]),
    statistics4:calc('移动拒绝边界','检验总体均值是否为 50。已知均值标准误为 2，双侧 z 检验临界值取 1.96。',[slider('样本均值',60,54,40,.1)],x=>['用均值差除以标准误，再看绝对值是否超过 1.96。',['z 值',fmt((x-50)/2)],['结论',Math.abs(x-50)>3.92?'拒绝原假设':'不拒绝']]),
    statistics5:calc('分解组间与组内变异','三组共 18 个独立观测，按等方差单因素方差分析计算。',[slider('组间平方和',120,36),slider('组内平方和',150,60,1)],(a,b)=>['先除以各自的自由度，再用组间均方除以组内均方。',['组间均方',fmt(a/2)],['组内均方',fmt(b/15)],['F',fmt(7.5*a/b)]]),
    statistics6:calc('观察残差的符号','拟合销量为 8＋3×广告投放单位数。',[slider('投放单位数',20,6),slider('实际销量',80,30)],(x,y)=>['实际值在拟合线上方时残差为正。',['拟合销量',8+3*x],['残差',y-8-3*x]]),
    management1:cases('管理理论辨认',['科学管理','人际关系学说','权变观点'],[
      ['先做工时研究，再统一装配动作。',0,'题眼是标准工时和作业方法。'],['同一位主管对熟手和新人采用不同带队方式。',2,'考虑环境和任务条件的差异。'],['非正式小组影响了员工对产量的态度。',1,'关注群体规范和归属感。']]),
    management2:calc('比较两个开店方案','大店旺季赚 90 万，淡季亏 30 万。小店两种情况下均赚 30 万。只比较期望收益。',[slider('旺季概率（%）',100,60)],p=>['大店期望收益为 90p−30(1−p)，小店为 30 万。',['大店（万）',fmt(1.2*p-30)],['比较结果',p===50?'相同':p>50?'大店高':'小店高']]),
    management3:calc('排出汇报层级','每位主管最多直接带同样多的人，各层尽量排满，顶层一人。',[slider('一线员工',200,64,2),slider('管理幅度',12,4,2)],(n,w)=>{let k=n,a=[];while(k>1){k=Math.ceil(k/w);a.push(k)}return ['各层主管人数由下往上为 '+a.join(' → ')+'。',['主管人数',a.reduce((s,v)=>s+v,0)],['含一线层数',a.length+1]]}),
    management5:cases('把控制放在合适时点',['前馈控制','现场控制','反馈控制'],[
      ['开工前核查原料规格。',0,'在问题发生前排除风险。'],['季度结束后分析客诉，修订下季计划。',2,'用已完成活动的结果指导下一期。'],['直播中发现声音偏弱，立即调高音量。',1,'活动尚在进行，能当场纠正。']]),
    management6:calc('评估试点是否值得推广','试点组与对照组的原始转化率均为 10%。假设平行趋势成立且无其他冲击。',[slider('试点组新转化率（%）',30,16),slider('对照组新转化率（%）',30,12)],(a,b)=>['从试点变化中扣掉对照组同期变化，再结合成本判断。',['试点变化（百分点）',a-10],['净变化（百分点）',a-b]]),
    intermediate1:calc('核对银行余额','银行对账单为 8,000 元，企业已记的在途收入和未兑现支票尚未反映在对账单中。',[slider('在途收入',3000,800,0,100),slider('未兑现支票',3000,500,0,100)],(a,b)=>['银行侧调节后金额应与企业侧调节后金额相等。',['未达净影响',money(a-b)],['银行调节后',money(8000+a-b)]]),
    intermediate2:calc('期末存货跌价','100 件商品，单位成本 20 元，仍需每件销售费 2 元。无期初准备。',[slider('单位估计售价',40,18,2)],p=>['逐件比较成本和可变现净值，售价上升也不确认未实现利润。',['单位净值',money(p-2)],['计提准备',money(100*Math.max(0,22-p))]]),
    intermediate3:calc('跟踪权益法投资','期初账面 300 万。按题意用权益法，净利润已经调整，无其他权益变动。',[slider('持股比例（%）',45,30,20),slider('被投资方利润（万）',200,100),slider('宣告股利（万）',100,40)],(s,p,d)=>['确认利润份额，再扣除分红份额。',['投资收益（万）',fmt(s*p/100)],['期末账面（万）',fmt(300+s*(p-d)/100)]]),
    intermediate5:calc('专利权摊销表','专利成本 12 万元，月初可供使用。直线摊销，残值为零。',[slider('使用寿命（年）',10,5,2),slider('已使用月数',120,12)],(n,m)=>['摊完后账面余额不再下降。',['每月应摊',money(10000/n)],['账面余额',money(Math.max(0,120000-10000*m/n))]]),
    intermediate6:calc('分摊合同交易价格','商品和服务可明确区分，单独售价合计 1,000 元。按比例分摊且无其他履约义务。',[slider('合同总价',1000,900,500,10),slider('商品单独售价',900,600,100,10)],(p,s)=>['先分配交易价格，分别在履约时确认收入。',['商品分得',money(p*s/1000)],['服务分得',money(p*(1-s/1000))]]),
    publicfinance1:cases('判断财政职能',['资源配置','收入分配','经济稳定'],[
      ['为无法向行人逐一收费的道路提供照明。',0,'问题在于市场供给不足。'],['衰退期扩大总需求以缓解失业。',2,'观察总产出和就业的变化。'],['对低收入家庭发放生活补助以缩小收入差距。',1,'观察不同家庭之间的收入差距。']]),
    publicfinance2:calc('对比财政支出结构','总支出固定为 500 亿，题设只分购买性与转移性两类。',[slider('购买性支出（亿）',500,300,0,5)],g=>['购买性支出直接换取商品或服务。转移性支出改变可支配收入。',['购买占比',pct(g/500)],['转移（亿）',500-g]]),
    publicfinance3:calc('分段算税','虚构税制，前 100 单位按 10%，超出部分按 20%，无扣除。',[slider('应税所得',400,160,10,5)],x=>{const t=Math.min(100,x)*.1+Math.max(0,x-100)*.2;return ['跨过分界线后，仅超过部分适用新税率。',['税额',fmt(t)],['平均税率',pct(t/x)]]}),
    publicfinance4:calc('债务余额怎样变化','期初债务 500 亿，分别录入本年发行与偿还本金，不考虑估值变化。',[slider('新发行（亿）',200,100),slider('偿还本金（亿）',200,80)],(a,b)=>['发行额包含借新还旧的部分，净融资才等于余额变化。',['净融资（亿）',a-b],['年末余额（亿）',500+a-b]]),
    publicfinance6:calc('比较购买和转移乘数','简单封闭经济，价格固定，税收定额，无挤出。两种政策分别增加 10 亿。',[slider('边际消费倾向（%）',90,75,10,5)],c=>['转移先转成家庭收入，只有用于消费的部分进入首轮需求。',['购买带动产出（亿）',fmt(1000/(100-c))],['转移带动产出（亿）',fmt(10*c/(100-c))]]),
    marketing1:cases('哪些因素能直接调整',['企业内部','微观外部环境','宏观环境'],[
      ['合作配送商全面涨价。',1,'配送商是直接影响交付的外部伙伴。'],['企业研发团队减少了两名工程师。',0,'员工属于企业自身资源。'],['当地人口年龄结构逐年变化。',2,'人口结构影响许多行业。']]),
    marketing2:cases('识别购买角色',['影响者','购买者','使用者'],[
      ['同学推荐耳机并讲解音质，没有参与下单。',0,'推荐改变了他人对品牌的评价。'],['妹妹每天戴耳机上网课。',2,'关注谁实际消费产品。'],['哥哥负责在平台下单付款。',1,'关注谁执行交易。']]),
    marketing3:calc('估算细分市场规模','本校两万人，目标群内部每位购买者每月买两杯。',[slider('目标群占比（%）',100,40),slider('群内购买比例（%）',100,25)],(a,b)=>['第二个比例的分母是目标群人数。',['目标人数',200*a],['月销量（杯）',4*a*b]]),
    marketing4:cases('给产品利益分层',['核心利益','形式产品','附加产品'],[
      ['顾客买台灯是为了舒适阅读。',0,'从顾客想解决的问题出发。'],['商家提供三年免费上门维护。',2,'交付后额外提供的服务。'],['灯具的颜色、品牌和造型。',1,'观察产品的具体外在表现。']]),
    marketing6:calc('直营还是经销','零售价 30 元，直营固定费用 1,000 元，每件配送费 5 元。经销供货价 20 元，无渠道费用。假设两者销量相同。',[slider('销量',500,150,0,10)],n=>['比较扣除渠道费用后的收入，生产成本相同，已略去。',['直营净收入',money(25*n-1000)],['经销净收入',money(20*n)]]),
    trade1:calc('谁生产布更划算','甲国生产一单位粮需 4 小时。乙国生产布、粮分别需 6、8 小时。',[slider('甲国制布工时',10,2,1)],a=>['每单位布放弃的粮越少，制布的比较优势越明显。',['甲放弃粮',fmt(a/4)],['乙放弃粮','0.75'],['优势方',a===3?'相同':a<3?'甲国':'乙国']]),
    trade2:calc('一箱出口品换几箱进口品','以出口价格除以进口价格，计算净易货贸易条件指数。基期两项均为 100。',[slider('出口价格指数',180,120,60),slider('进口价格指数',180,100,60)],(x,m)=>['指数超过 100，说明单位出口品换得的进口品比基期多。',['贸易条件',fmt(100*x/m)],['相对基期',x===m?'持平':x>m?'改善':'恶化']]),
    trade3:calc('按相对数量判断禀赋','乙国有 200 单位资本、100 单位劳动。在相同计量口径下比较甲乙两国。',[slider('甲国资本',500,300,10,10),slider('甲国劳动',200,100,10,10)],(k,l)=>['比较资本劳动比，与国土或总人口无关。',['甲 K/L',fmt(k/l)],['资本相对丰裕',k===2*l?'相同':k>2*l?'甲国':'乙国']]),
    trade4:calc('规模扩大后成本降多少','建厂成本固定为 6,000，单位变动成本为 12。',[slider('产量',1000,200,50,10)],q=>['销量扩大能摊薄固定成本，但无法消除单位变动成本。',['单位固定成本',fmt(6000/q)],['平均总成本',fmt(12+6000/q)]]),
    trade6:calc('识别贸易转移','本国产品成本 120，非成员国报价 80，统一从量税 35。结盟后只免成员国关税。无运输费用。',[slider('成员国报价',119,100,81)],p=>['结盟前向非成员国购买。比较结盟后的到岸含税价，同时注意真实资源成本。',['新供应方',p<115?'成员国':p===115?'同价':'非成员国'],['每件资源成本增加',p===115?'视选择而定':p<115?p-80:0]]),
    audit1:cases('选出最直接的认定',['存在','完整性','计价和分摊'],[
      ['资产负债表中的仓库实际不存在。',0,'从账面出发检查实物是否真实。'],['库存材料腐坏，仍按完好材料计价。',2,'实物存在，要检查金额是否合理。'],['期末对供应商的欠款未列入报表。',1,'已有义务是否全部列报？']]),
    audit2:calc('由重要性安排工作','教学题给定利润基准的 5% 作为整体重要性。自行调节执行比例，仅作练习。',[slider('基准利润（万）',2000,1000,100,50),slider('执行比例（%）',90,70,40)],(p,r)=>['实际执行的重要性低于整体重要性，具体比例依赖专业判断。',['整体（万）',fmt(p*.05)],['实际执行（万）',fmt(p*.05*r/100)]]),
    audit3:cases('选择取证方法',['观察','函证','重新计算'],[
      ['直接向银行发出询问并控制回函。',1,'审计人员取得第三方直接书面答复。'],['在现场观看员工盘点存货。',0,'关注他人正在执行的过程。'],['用合同利率独立核对利息金额。',2,'核查数据运算是否准确。']]),
    audit4:calc('反推可接受检查风险','教学风险模型，目标审计风险 2%。保持其他条件不变。',[slider('重大错报风险（%）',100,40,5)],r=>['重大错报风险越高，允许漏检的空间越小。实际风险评估还要考虑定性信息。',['检查风险上限',pct(2/r)],['目标审计风险','2%']]),
    audit6:cases('选择审计意见',['保留意见','否定意见','无法表示意见'],[
      ['证据充分，已确认未更正错报重大且广泛。',1,'已经取得证据证明报表整体存在重大问题。'],['必要记录丢失，替代程序也无效，潜在影响重大且广泛。',2,'关键是取证受限且可能影响广泛。'],['已确认未更正错报重大但不广泛。',0,'已知问题集中在有限项目，尚未广泛影响报表。']]),
    managerial1:cases('判断管理会计职能',['预测','决策','控制'],[
      ['根据上年订单估算下季度需求。',0,'输出未来可能发生的业务量。'],['对比自制与外购成本，选定供应方案。',1,'需要在多个方案之间取舍。'],['发现耗材超标后及时纠正。',2,'用标准与实际比较并采取行动。']]),
    managerial2:calc('用高低点法拆成本','低点产量 100 件，成本 800 元。高点产量 300 件。假设成本关系为直线。',[slider('高点成本',2400,1600,800,20)],h=>{const v=(h-800)/200;return ['先用成本差除以业务量差，再代回低点。',['单位变动成本',money(v)],['固定成本',money(800-100*v)]]}),
    managerial3:calc('两种方法的利润差','无期初库存，生产 500 件，固定制造费用 2,000 元，按本期产量均摊。',[slider('本期销量',500,400,0,10)],s=>['完全成本法将未售部分固定制造费用留在存货中。',['期末存货量',500-s],['完全法利润高出',money((500-s)*4)]]),
    managerial5:calc('判断是否接特殊订单','闲置产能可生产 100 件，不影响常规销售。单位增量成本 12 元，接单另付 200 元。',[slider('订单数量',100,60,10),slider('报价',25,18,10)],(q,p)=>{const d=q*(p-12)-200;return ['增量收益扣除全部增量成本。未改变的固定成本不参与比较。',['增量利润',money(d)],['按利润判断',d>0?'接受':d<0?'放弃':'无差异']]}),
    managerial6:calc('寻找经济订货批量','年需求 3,600 件，每次订货成本 50 元，每件年储存费 4 元。即时补货，无缺货。',[slider('每批订购量',900,200,50,10)],q=>['相关年成本为 180000/Q＋2Q。两项相等时达到最低点。',['年订货成本',money(180000/q)],['年储存成本',money(2*q)],['合计',money(180000/q+2*q)]]),
    cost1:calc('核对生产成本账户','期初在产品成本 800 元，无损失和其他转出。',[slider('本期投入',8000,5000,2000,100),slider('期末在产',2000,600,0,100)],(a,b)=>['可分配成本分给完工和期末在产品。',['可分配',money(800+a)],['完工转出',money(800+a-b)]]),
    cost2:calc('按工时分配制造费用','甲乙共同发生制造费用 6,000 元，按机器工时分配。',[slider('甲工时',500,200,0,10),slider('乙工时',500,100,10,10)],(a,b)=>['每机器小时分配 '+money(6000/(a+b))+'，两产品分配额合计应为 6,000 元。',['甲产品',money(6000*a/(a+b))],['乙产品',money(6000*b/(a+b))]]),
    cost4:calc('分批法结转','甲批全部完工，乙批未完工。两批直接费用分别为 3,000 和 2,000 元，间接费按工时分配。',[slider('间接费用',5000,2000,0,100),slider('甲工时占比（%）',100,60)],(h,r)=>['乙批成本留在在产品，不能摊入甲批。',['甲完工成本',money(3000+h*r/100)],['乙在产成本',money(2000+h*(1-r/100))]]),
    cost5:calc('还原半成品成本','成品耗用半成品 5,000 元，按上步当期成本构成还原，假设只有材料和加工费。',[slider('上步材料占比（%）',100,60)],r=>['还原只改变项目结构，合计应保持 5,000 元。',['直接材料',money(50*r)],['加工费',money(5000-50*r)]]),
    cost6:calc('拆解材料成本差异','标准耗用 100 千克，每千克 8 元。先替换用量再替换价格，正数表示超支。',[slider('实际耗用',150,110,50),slider('实际单价',15,9,4)],(q,p)=>['两项影响合计等于实际成本减标准成本。',['量差',money((q-100)*8)],['价差',money(q*(p-8))],['总差',money(q*p-800)]]),
    banking1:calc('从名义利率到实际利率','按同一年度利率及物价涨幅计算购买力变化。',[slider('名义利率（%）',15,5,0,.5),slider('通胀率（%）',15,3,-5,.5)],(i,r)=>['精确式为 (1＋名义利率)/(1＋通胀率)−1，两者较小时可用差值近似。',['实际利率',pct((i-r)/(100+r))],['近似值',pct((i-r)/100)]]),
    banking2:calc('贴现一张零息债券','到期一次支付 1,000 元，假设无违约且按年复利折现。',[slider('剩余年限',10,3,1),slider('年到期收益率（%）',15,5,0,.5)],(n,r)=>['固定到期现金流下，要求的收益率上升，现价下降。',['理论现价',money(1000/(1+r/100)**n)],['到期支付','1,000 元']]),
    banking3:calc('银行的净利息收入','全年平均贷款 800 万、计息存款 900 万，其余项目不计息。',[slider('贷款利率（%）',10,5,1,.1),slider('存款利率（%）',6,2,0,.1)],(a,b)=>['贷款利息扣除存款利息，尚未扣除信用损失和运营支出。',['利息收入（万）',fmt(8*a)],['净利息收入（万）',fmt(8*a-9*b)]]),
    banking5:calc('固定篮子的价格变化','基期买 10 份饭和 20 次车票，单价分别为 10 元与 2 元。数量不变。',[slider('本期饭价',20,12,5,.5),slider('本期票价',5,2,1,.5)],(a,b)=>['先算两期同一篮子的成本，再除以基期成本 140 元。',['本期指数',fmt((10*a+20*b)/1.4)],['较基期涨幅',pct((10*a+20*b)/140-1)]]),
    banking6:calc('资本能吸收多少损失','银行资产 1,000 万元，负债不变，损失直接冲减资产。',[slider('初始权益（万）',200,80,20),slider('资产损失（万）',250,40)],(e,l)=>['权益吸收损失。这里仅考察账面偿付能力，未模拟短期流动性。',['初始杠杆',fmt(1000/e)],['剩余权益（万）',e-l],['状态',e<l?'资不抵债':e===l?'权益耗尽':'权益为正']])
  };
  return mini[code];
}
