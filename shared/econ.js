// 经管课共用的坐标系、拖动与数值控件。课内练习保留在本页，不写入原有闯关成绩。
const econ = (() => {
  const subject=document.body.dataset.subject;
  const code=subject+chapter;
  const fmt=(n,d=2)=>Number(n.toFixed(d)).toLocaleString('zh-CN',{maximumFractionDigits:d});
  const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
  const stats=(...pairs)=>'<div class="ec-stats">'+pairs.map(([s,n])=>'<div>'+s+'<b>'+n+'</b></div>').join('')+'</div>';
  const svg=(content,desc)=>'<svg class="ec-plot" viewBox="0 0 360 224" aria-label="'+desc+'" role="img">'+content+'</svg>';
  const line=(x,y,a,b,c='#bed9d3',w=1,attr='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" stroke-width="'+w+'" '+attr+'/>';
  const dot=(x,y,r,c,attr='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#192f37" stroke-width="1.8" '+attr+'/>';
  const label=(x,y,s,color='#37565a',anchor='middle')=>'<text x="'+x+'" y="'+y+'" fill="'+color+'" text-anchor="'+anchor+'">'+s+'</text>';
  const sea='#00765b',coral='#bd442c',navy='#253f63';
  function grid(xmin,xmax,ymax,xName,yName,nx=5,ny=5){
    const x=v=>42+(v-xmin)*300/(xmax-xmin), y=v=>190-v*156/ymax;
    let art='<defs><clipPath id="ec-box"><rect x="42" y="34" width="300" height="156"/></clipPath></defs>';
    art+=label(10,20,yName,navy,'start')+label(346,20,xName+' →',navy,'end');
    for(let i=0;i<=nx;i++){
      const v=xmin+i*(xmax-xmin)/nx;
      art+=line(x(v),34,x(v),190)+label(x(v),209,fmt(v,1));
    }
    for(let i=0;i<=ny;i++){
      const v=ymax*i/ny;
      art+=line(42,y(v),342,y(v))+label(35,y(v)+4,fmt(v,1),'#37565a','end');
    }
    art+=line(42,34,42,190,navy,1.8)+line(42,190,342,190,navy,1.8);
    function curve(f,color,pick){
      const xy=[42,y(f(xmin)),342,y(f(xmax))];
      return line(...xy,color,3.3)+(pick?line(...xy,'transparent',25,'data-grab="'+pick+'"'):'');
    }
    const plot=body=>art+'<g clip-path="url(#ec-box)">'+body+'</g>';
    const focus=(a,b)=>line(x(a),y(b),x(a),190,navy,1.4,'stroke-dasharray="4 4"')+line(42,y(b),x(a),y(b),navy,1.4,'stroke-dasharray="4 4"')+dot(x(a),y(b),6,'#ffda55','pointer-events="none"');
    return {x,y,plot,curve,focus};
  }
  function controls(root,fields,redraw){
    const host=root.querySelector('.ec-controls');
    host.innerHTML=fields.map(([name,min,max,step,v])=>'<label>'+name+'<output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join('');
    const sliders=[...host.querySelectorAll('input')];
    const sync=()=>sliders.forEach((s,i)=>s.previousElementSibling.textContent=fmt(+s.value)+(fields[i][5]||''));
    const draw=()=>{sync();redraw(...sliders.map(s=>+s.value))};
    host.oninput=draw;
    draw();
    return {sliders,draw,sync};
  }
  function draggable(root,start,move){
    const surface=root.querySelector('.ec-plot');
    // 移动端以外层 SVG 判定滚动手势。重绘时内部图元会被替换。
    surface.style.touchAction='none';
    const coord=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(surface.getScreenCTM().inverse());
    let drag;
    surface.onpointerdown=e=>{
      const key=e.target.dataset.grab;
      if(!key||drag||e.button!==0)return;
      e.preventDefault();
      surface.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,key,origin:coord(e),initial:start(key)};
    };
    surface.onpointermove=e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const pt=coord(e);
      move(drag.key,drag.initial,pt.x-drag.origin.x,pt.y-drag.origin.y);
    };
    surface.onlostpointercapture=()=>{drag=null};
  }
  function frame(root,description,legend=''){
    root.innerHTML='<div class="ec-summary" aria-live="polite"></div>'+svg('',description)+legend+'<div class="ec-controls"></div><p class="ec-result"></p>';
    return (summary,graphic,explain)=>{
      root.querySelector('.ec-summary').innerHTML=summary;
      root.querySelector('svg').innerHTML=graphic;
      root.querySelector('.ec-result').textContent=explain;
    };
  }
  function market(root){
    const show=frame(root,'需求向右下倾斜，供给向右上倾斜。黄色点为均衡。','<div class="ec-legend"><b>需求 D ↘</b><b>供给 S ↗</b>黄色点为均衡</div>');
    const {curve,plot,focus}=grid(0,120,50,'数量 Q','价格 P（元）',6);
    const ui=controls(root,[['需求平移',-20,20,1,0,' 件'],['供给平移',-20,20,1,0,' 件']],(d,s)=>{
      const p=(80+d-s)/4,q=60+(d+s)/2;
      show(stats(['均衡价格',fmt(p)+' 元'],['均衡数量',fmt(q)+' 件']),
        plot(curve(v=>(100+d-v)/2,sea,'0')+curve(v=>(v-20-s)/2,coral,'1')+focus(q,p)),
        '令 '+(100+d)+' − 2P ＝ '+(20+s)+' ＋ 2P。与初始均衡相比，价格'+change(p-20,'元')+'，数量'+change(q-60,'件')+'。');
    });
    function change(v,unit){return v===0?'不变':(v>0?'增加':'减少')+fmt(Math.abs(v))+' '+unit}
    draggable(root,k=>+ui.sliders[k].value,(k,v,dx,dy)=>{
      ui.sliders[k].value=Math.round(v+dx/2.5+(k==='0'?-1:1)*2*dy/3.12);
      ui.draw();
    });
  }
  function macro(root){
    const show=frame(root,'产品市场 IS 与货币市场 LM 的共同均衡','<div class="ec-legend"><b>IS ↘</b><b>LM ↗</b>参照产出为 250</div>');
    const {curve,plot,focus}=grid(150,360,10,'产出 Y','利率 r（%）',6);
    controls(root,[['政府购买 G',20,80,1,50],['参照利率 r₀',1,7,.25,5,'%']],(g,r0)=>{
      const y=(325+2*g-10*r0)/1.5,r=r0+(y-250)/20;
      show(stats(['均衡产出 Y',fmt(y)],['均衡利率 r',fmt(r)+'%']),
        plot(curve(v=>(200+2*g-v)/10,sea)+curve(v=>r0+(v-250)/20,coral)+focus(y,r)),
        'IS 为 Y＝'+(200+2*g)+'−10r，LM 为 r＝'+r0+'＋(Y−250)/20。增加 G 使 IS 右移。提高参照利率会使 LM 上移，压低均衡产出。');
    });
  }
  function regression(root){
    const points=[[1,2],[2.5,4],[4,3],[6,7],[7.5,6],[9,8]];
    const show=frame(root,'拖动散点改变拟合直线，竖虚线为残差','<div class="ec-points" role="group" aria-label="选择观测点">'+points.map((_,i)=>'<button data-idx="'+i+'">点 '+(i+1)+'</button>').join('')+'</div>');
    const {plot,curve,x,y}=grid(0,10,10,'解释变量 x','观测值 y');
    let active=0;
    function fit(){
      const n=points.length,avg=i=>points.reduce((s,p)=>s+p[i],0)/n;
      const mx=avg(0),my=avg(1);
      const sum=f=>points.reduce((s,[u,v])=>s+f(u,v),0);
      const xx=sum(u=>(u-mx)**2),yy=sum((u,v)=>(v-my)**2);
      const ok=xx>1e-10,b=ok?sum((u,v)=>(u-mx)*(v-my))/xx:0,a=my-b*mx;
      const f=u=>a+b*u;
      const sse=sum((u,v)=>(v-f(u))**2);
      const [u,v]=points[active];
      const trend=ok?plot(curve(f,sea,0)+points.map(([s,t])=>line(x(s),y(t),x(s),y(f(s)),coral,1.8,'stroke-dasharray="3 3"')).join('')):plot('');
      const circles=points.map(([s,t],i)=>dot(x(s),y(t),i===active?8:6,i===active?'#ffda55':'#8bcaff','data-grab="'+i+'"')+
        '<circle cx="'+x(s)+'" cy="'+y(t)+'" r="13" fill="transparent" data-grab="'+i+'"/>').join('');
      show(stats(['斜率',ok?fmt(b,3):'无唯一解'],['截距',ok?fmt(a,3):'无唯一解'],['R²',ok&&yy>1e-10?fmt(clamp(1-sse/yy,0,1),3):'未定义']),
        trend+circles,ok?'ŷ＝'+fmt(a,3)+(b<0?' − ':' ＋ ')+fmt(Math.abs(b),3)+'x。点 '+(active+1)+' 的残差为 '+fmt(v-f(u),3)+'，残差平方和为 '+fmt(sse,3)+'。'+(yy<1e-10?'所有 y 相同，总离差平方和为零。':''):'所有 x 相同，无法唯一确定斜率和截距。请左右移动任意一点。');
      root.querySelectorAll('[data-idx]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===active)));
    }
    const ui=controls(root,[['横坐标 x',0,10,.1,1],['纵坐标 y',0,10,.1,2]],(u,v)=>{points[active]=[u,v];fit()});
    function select(i){
      active=i;
      points[i].forEach((v,j)=>ui.sliders[j].value=v);
      ui.sync();fit();
      return points[i].slice();
    }
    root.querySelector('.ec-points').onclick=e=>{if(e.target.dataset.idx!==undefined)select(+e.target.dataset.idx)};
    draggable(root,k=>select(+k),(k,[u,v],dx,dy)=>{
      ui.sliders[0].value=u+dx/30;
      ui.sliders[1].value=v-dy/15.6;
      ui.draw();
    });
  }
  function finance(root){
    const show=frame(root,'同一笔金额的复利增长和折现曲线','<div class="ec-legend"><b>今天存入 → 终值</b><b>未来领取 → 现值</b></div>');
    controls(root,[['给定金额 A',1000,50000,500,10000,' 元'],['年利率 i',0,20,.25,5,'%'],['期限 n',1,30,1,5,' 年']],(a,i,n)=>{
      const k=1+i/100,fv=a*k**n,pv=a/k**n;
      const scale=fv>800000?1000000:fv>80000?10000:1000;
      const unit=scale===1000?'千元':scale===10000?'万元':'百万元';
      const {x,y,plot}=grid(0,n,Math.ceil(fv/scale*1.1),'期限（年）','金额（'+unit+'）',Math.min(n,5),4);
      const graph=(sign,c)=>'<polyline fill="none" stroke="'+c+'" stroke-width="3" points="'+Array.from({length:n+1},(_,t)=>x(t)+','+y(a*k**(t*sign)/scale)).join(' ')+'"/>';
      show(stats(['终值 FV（元）',fv.toFixed(2)],['现值 PV（元）',pv.toFixed(2)]),
        plot(graph(1,sea)+graph(-1,coral))+dot(x(n),y(fv/scale),4,sea)+dot(x(n),y(pv/scale),4,coral),
        '按年复利。今天存 '+fmt(a)+' 元，'+n+' 年后有 '+fv.toFixed(2)+' 元。若目标是 '+n+' 年后拿到 '+fmt(a)+' 元，今天只需存 '+pv.toFixed(2)+' 元。');
    });
  }

  // 以借方为正、贷方为负。练习章节从对应业务发生前的余额开始。
  function ledger(root){
    const transactions=[
      ['投资人将 20,000 元注册资本转入公司银行账户。','银行存款','实收资本',20000,'收到股东出资，资产和所有者权益同步增加。'],
      ['取得 6 个月借款 5,000 元，款项存入银行。','银行存款','短期借款',5000,'借入的款项将来要还，形成负债。'],
      ['赊购一批纸张 3,000 元，已按实际成本验收入库。','原材料','应付账款',3000,'赊购先欠供应商货款，银行存款暂时不动。'],
      ['银行转账 2,000 元，偿还部分纸张货款。','应付账款','银行存款',2000,'付款冲减已有负债，无须再记材料。'],
      ['车间领用纸张 2,400 元，全部直接用于生产这批笔记本。','生产成本','原材料',2400,'直接材料由仓库转入在产品。'],
      ['笔记本全部完工入库，实际总成本 2,400 元。假设没有其他生产费用。','库存商品','生产成本',2400,'完工成本从生产成本转到库存商品。'],
      ['笔记本全部赊销，已交付并满足收入确认条件。售价 4,000 元，先记收入。','应收账款','主营业务收入',4000,'客户欠款形成债权，按售价确认收入。'],
      ['结转刚售出的笔记本成本 2,400 元。','主营业务成本','库存商品',2400,'结转按实际成本，别再使用售价。'],
      ['客户将 4,000 元货款全额汇入银行。','银行存款','应收账款',4000,'收款冲掉债权，不能再确认一遍收入。'],
      ['银行支付本月行政部门办公费 300 元。','管理费用','银行存款',300,'当期行政开销直接计入管理费用。'],
      ['月末将主营业务收入 4,000 元转入本年利润。','主营业务收入','本年利润',4000,'收入原为贷方余额，结转时借记收入。'],
      ['将主营业务成本 2,400 元转入本年利润。','本年利润','主营业务成本',2400,'结转成本时借记本年利润。'],
      ['最后将管理费用 300 元转入本年利润。','本年利润','管理费用',300,'本年利润贷方余额 1,300 元，等于本期收入减成本和费用。']
    ];
    const names=[...new Set(transactions.flatMap(t=>t.slice(1,3)))].sort((a,b)=>a.localeCompare(b,'zh-CN'));
    const [first,end]=[[0,13],[0,2],[2,4],[4,6],[6,9],[9,13]][chapter-1];
    let i=first;
    const balances=Object.fromEntries(names.map(name=>[name,0]));
    function post([,d,c,v]){balances[d]+=v;balances[c]-=v}
    transactions.slice(0,first).forEach(post);
    const options='<option value="">选科目</option>'+names.map(n=>'<option>'+n+'</option>').join('');
    const entry=side=>'<div class="ec-entry"><b>'+side+'</b><select aria-label="'+side+'方科目">'+options+'</select><input aria-label="'+side+'方金额" placeholder="金额（元）" type="number" step=".01" min="0" inputmode="decimal"></div>';
    function showBooks(){
      const amt=k=>fmt(balances[k]);
      root.querySelector('.ec-summary').innerHTML=stats(['银行存款',amt('银行存款')],['应收账款',amt('应收账款')],['应付账款',fmt(-balances['应付账款'])]);
      root.querySelector('.ec-books').innerHTML=names.filter(k=>balances[k]).map(k=>'<div><span>'+k+'</span><b>'+(balances[k]>0?'借':'贷')+'　'+fmt(Math.abs(balances[k]))+'</b></div>').join('')||'尚未入账';
    }
    function render(){
      const [q,debit,credit,v,why]=transactions[i];
      root.innerHTML='<div class="ec-summary"></div><details><summary>查看科目余额（元）</summary><div class="ec-books"></div></details>'+
        '<div class="ec-receipt"><strong>小本子文具厂　·　第 '+(i-first+1)+' / '+(end-first)+' 笔</strong><p>'+q+'</p></div>'+
        '<form novalidate>'+entry('借')+entry('贷')+'<p class="ec-result" role="status">借贷方分别选择科目，填写相等的金额。</p><div class="ec-cta"><button class="plain" type="button">给个提示</button><button class="btn primary">检查分录</button></div></form>';
      showBooks();
      const form=root.querySelector('form'),tip=form.querySelector('p');
      const [d,a,c,b,hint,send]=form.elements;
      let done=false;
      hint.onclick=()=>{tip.textContent=why+' 先找借方科目「'+debit+'」。'};
      form.onsubmit=e=>{
        e.preventDefault();
        if(done){
          if(++i<end){render();return}
          init();return;
        }
        const msg=!d.value||!c.value||!a.value||!b.value?'先填完两个科目和金额。':
          +a.value!==+b.value?'借贷金额不平，请检查两边。':
          +a.value!==v?'借贷相等了，再核对本笔业务的金额。':
          d.value===credit&&c.value===debit?'两个科目都找到了，借贷方向反了。':
          d.value!==debit?'借方科目再想想。'+why:c.value!==credit?'借方正确，请再核对贷方。'+why:'';
        tip.classList.toggle('incorrect',!!msg);
        if(msg){tip.textContent=msg;return}
        done=true;
        post(transactions[i]);showBooks();
        for(const item of [d,c,a,b])item.disabled=true;
        hint.hidden=true;
        tip.textContent='✓ 已入账。'+why+(i+1!==end?'':end===13?' 月末结账完成，银行存款 '+fmt(balances['银行存款'])+' 元。':' 本章业务已全部入账。');
        send.textContent=i+1===end?'重新经营 ↻':'下一笔 →';
      };
    }
    render();
  }

  // 其余考点配独立的参数实验，用同一套输入控件显示计算过程。
  function calculator(fields,solve){
    return root=>{
      root.innerHTML='<div class="ec-summary" aria-live="polite"></div><div class="ec-controls"></div><p class="ec-result"></p>';
      controls(root,fields,(...values)=>{
        const [detail,...results]=solve(...values);
        root.querySelector('.ec-summary').innerHTML=stats(...results);
        root.querySelector('p').textContent=detail;
      });
    };
  }
  const labs={
    micro1:[4,'拖动供需曲线','按住绿线或红线左右拖动，也可以用滑杆。试着让均衡价格涨到 25 元。',market],
    micro2:[2,'提价能增收吗','沿着 Q＝100−2P 改变价格，找出总收益的峰值。',calculator([['单价',1,49,1,20,' 元']],p=>['点弹性绝对值为 '+fmt(2*p/(100-2*p))+'。'+(p<25?'再提一点价，总收益增加。':p===25?'此处总收益最大。':'降一点价反而能增收。'),['销量',100-2*p],['总收益',p*(100-2*p)+' 元']])],
    micro3:[2,'分配零花钱','拿 60 元买单价 5 元的 X 和单价 3 元的 Y，允许分割。',calculator([['购买 X',0,12,1,4]],x=>['效用 U＝XY。试着让两种商品各花掉一半预算。',['剩余可买 Y',fmt((60-x*5)/3)],['效用',fmt(x*(60-x*5)/3)]])],
    micro4:[5,'摊薄固定成本','设总成本为 100＋Q²。调整产量，找出平均成本的最低点。',calculator([['产量 Q',1,25,1,6]],q=>['平均成本＝100/Q＋Q，边际成本＝2Q。'+(q<10?'多生产一点可以降低平均成本。':q===10?'两者相等，平均成本最低。':'边际成本已经高于平均成本。'),['平均成本',fmt(100/q+q)],['边际成本',2*q]])],
    micro5:[4,'垄断者如何定价','需求为 P＝60−Q，边际成本为 10，无固定成本。',calculator([['产量 Q',0,50,1,18]],q=>['边际收益为 '+(60-2*q)+'。最优点令 MR＝10，再沿需求曲线读价格。',['售价',60-q],['利润',(50-q)*q]])],
    micro6:[4,'税收与福利','从每件商品征税，买方价与卖方价相差税额。设需求价 60−Q，供给价 Q。',calculator([['单位税',0,60,2,10]],t=>['交易量从 30 降到 '+(30-t/2)+'。无谓损失是税楔与减少的交易量构成的三角形面积。',['税收',t*(30-t/2)],['无谓损失',t*t/4]])],
    macro1:[5,'物价指数换算','固定篮子在基期花费 200 元，比较本期的支出。',calculator([['本期篮子成本',150,300,2,220,' 元']],a=>['指数以基期为 100，涨幅相对基期计算。',['CPI',a/2],['累计涨幅',(a/2-100)+'%']])],
    macro2:[4,'乘数放大几倍','只考虑简单封闭经济、定量税与固定利率。',calculator([['边际消费倾向',.1,.9,.05,.6],['新增政府购买',5,50,5,20]],(c,g)=>['首轮增加 '+g+'，次轮增加 '+fmt(g*c)+'，各轮相加是首轮除以 1−c。',['乘数',fmt(1/(1-c))],['产出增量',fmt(g/(1-c))]])],
    macro3:[3,'沿 IS 曲线移动','设 I＝80−5r，Y＝300−10r。利率用百分点数代入。',calculator([['利率 r',0,10,.5,5,'%']],r=>['利率每上升 1 个百分点，投资减少 5，均衡产出减少 10。',['计划投资',80-5*r],['均衡产出',300-10*r]])],
    macro4:[4,'货币市场出清','设实际货币需求为 0.5Y−10r，改变产出和实际货币供给。',calculator([['产出 Y',200,400,10,250],['实际供给 M/P',50,100,5,75]],(y,m)=>['r＝(0.5Y−M/P)/10。供给增加会压低同一产出下的均衡利率。',['交易需求项',y/2],['均衡利率',fmt((y/2-m)/10)+'%']])],
    macro5:[2,'移动 IS 与 LM 曲线','调整政府购买和参照利率。参照利率是 Y＝250 时 LM 上的利率，黄点给出两市场共同均衡。',macro],
    macro6:[4,'总需求和供给冲击','设 AD 为 P＝a−Y，短期 AS 为 P＝b＋Y。',calculator([['需求截距 a',160,260,5,200],['成本截距 b',0,80,5,20]],(a,b)=>['令两条曲线价格相等。试着只调高 b，观察产出与价格方向。',['产出 Y',(a-b)/2],['价格水平 P',(a+b)/2]])],
    finance1:[4,'单利的利息','本金 10,000 元，按年单利计息。',calculator([['年利率',0,15,.5,5,'%'],['期限',1,15,1,3,' 年']],(r,n)=>['每年只按本金计息，每年利息 '+100*r+' 元。',['利息',fmt(100*r*n)],['本利和',fmt(10000+100*r*n)]])],
    finance2:[2,'复利与折现','同一个金额，分别当作今天的本金和未来的目标。调整利率与期限，比较两个方向。',finance],
    finance3:[3,'期初还是期末','每年支付 1,000 元，保持支付次数相同。',calculator([['年利率',0,12,.5,5,'%'],['支付次数',1,20,1,5]],(r,n)=>{
      const pv=r?1000*(1-(1+r/100)**(-n))/(r/100):1000*n;
      return ['每笔提前一期，现值多 '+fmt(pv*r/100)+' 元。',['普通年金现值',fmt(pv)],['预付年金现值',fmt(pv*(1+r/100))]];
    })],
    finance4:[5,'改变融资结构','假设税前债务成本为 6%，权益成本为 12%，利息可全额抵税，两种成本率保持不变。',calculator([['债务权重',0,90,5,40,'%'],['所得税税率',0,40,5,25,'%']],(w,t)=>['债务成本按税后口径加权，权益权重为 '+(100-w)+'%。',['税后债务成本',fmt(6*(1-t/100))+'%'],['WACC',fmt(12*(1-w/100)+6*w/100*(1-t/100))+'%']])],
    finance5:[2,'存货如何影响速动比率','流动资产 200 万元，其中只有存货属于非速动资产。',calculator([['存货',0,200,5,80,' 万'],['流动负债',20,200,5,100,' 万']],(s,d)=>['存货占比越高，同样的流动资产中能快速变现的部分越小。',['流动比率',fmt(200/d)],['速动比率',fmt((200-s)/d)]])],
    finance6:[4,'拆解净资产收益率','销售净利率为 8%，调节周转速度和权益乘数。此处各比率采用一致的平均余额。',calculator([['总资产周转率',.5,3,.1,1.5,' 次'],['权益乘数',1,4,.1,2]],(t,m)=>['ROE＝净利率 × 总资产周转率 × 权益乘数。杠杆提高也会放大亏损风险。',['总资产净利率',fmt(8*t)+'%'],['ROE',fmt(8*t*m)+'%']])],
    econometrics1:[4,'从模型到观测值','设 y＝2＋3x＋u，且给定 x 时误差均值为零。',calculator([['解释变量 x',0,10,1,3],['扰动 u',-5,5,.5,2]],(x,u)=>['固定 x 再改变扰动，条件均值不变，单次观测会偏离它。',['条件均值',2+3*x],['观测值',2+3*x+u]])],
    econometrics2:[3,'拖动散点做回归','拖动任意点，或选中点后微调坐标。竖虚线标出残差，试着让直线向右下倾斜。',regression],
    econometrics3:[3,'拟合优度','含截距的样本内最小二乘回归，总离差平方和为 100。',calculator([['残差平方和',0,100,1,25]],s=>['解释部分与残差部分相加等于总离差平方和。',['解释平方和',100-s],['R²',fmt(1-s/100)]])],
    econometrics4:[3,'显著性与精度','双侧检验原假设 β＝0。假设临界值为 2，取严格超过临界值为拒绝。',calculator([['估计系数',-5,5,.1,2],['标准误',.1,3,.1,.8]],(b,s)=>['对应的置信区间为 ['+fmt(b-2*s)+'，'+fmt(b+2*s)+']。',['t 统计量',fmt(b/s)],['结论',Math.abs(b)>2*s?'拒绝':'不拒绝']])],
    econometrics5:[2,'共线性放大多少','调节用其余解释变量回归某一解释变量得到的辅助 R²。',calculator([['辅助 R²',0,.99,.01,.8]],r=>['在其他条件相同时，系数方差乘以 VIF，标准误乘以其平方根。',['VIF',fmt(1/(1-r))],['标准误倍数',fmt(1/Math.sqrt(1-r))]])],
    econometrics6:[4,'两组斜率相同吗','拟合值为 5＋2x＋3D＋bxD。比较 D 为 0 和 1 的两组。',calculator([['解释变量 x',0,10,.5,3],['交互系数 b',-3,3,.5,1]],(x,b)=>['两组之差为 3＋bx＝'+fmt(3+b*x)+'。当 b 非零时，组间差距随 x 变化。',['基准组',5+2*x],['另一组',8+(2+b)*x]])]
  };
  if(subject==='accounting'){
    labs[code]=[[6,2,3,4,2,4][chapter-1],['经营一家文具厂','出资与借款','赊购与付款','领料与入库','赊销与收款','费用与结账'][chapter-1],(chapter===1?'从零开始，完成 13 笔业务。':'接着前面的业务练习，可查看期初带入的余额。')+'本例忽略税费，每笔按一借一贷填写。',ledger];
  }
  const [unit,title,goal,draw]=labs[code] || businessLab(code,{
    fmt,stats,grid,controls,draggable,frame,calculator,line,dot,label,sea,coral,navy
  });
  function init(){draw(document.getElementById('econ-lab'))}
  function figure(i){
    const rule='<div class="formula"><b>'+topics[i].formula+'</b></div>';
    return i+1===unit?rule+hands(title,'<p class="goal">'+goal+'</p><div id="econ-lab"></div>','econ.init()'):rule;
  }
  return {init,figure};
})();
function studyFigure(i){return econ.figure(i)}

document.addEventListener('DOMContentLoaded',econ.init);
