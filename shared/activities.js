// 首选本章专属互动，其他章节用已学的四张卡片做线索配对。
const courseActivity=(()=>{
  let chosen={title:'考点配对',draw:match};
  function register(folder,n,title,draw){
    if(document.body.dataset.subject===folder && chapter===n)chosen={title,draw};
  }
  function match(root){
    const shuffled=()=>{
      const ids=[0,1,2,3];
      for(let i=3;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [ids[i],ids[j]]=[ids[j],ids[i]];
      }
      return ids;
    };
    const order=shuffled(),deck=shuffled(),used=new Set();
    let sel=null;
    function render(msg){
      root.innerHTML='<p>先点一张考点卡，再选对应的解题提醒。配齐四组即可，选错可以重试。</p><div class="tilebox">'+order.filter(i=>!used.has(i)).map(i=>'<button data-name="'+i+'" aria-pressed="'+(sel===i)+'" class="'+(sel===i?'lit':'')+'">'+topics[i].name+'</button>').join('')+'</div><div class="resultbox" role="status">'+used.size+' / 4　'+msg+'</div><div class="tilebox">'+deck.filter(i=>!used.has(i)).map(i=>'<button data-tip="'+i+'" '+(sel==null?'disabled':'')+'>'+topics[i].trap+'</button>').join('')+'</div>';
    }
    root.onclick=e=>{
      const data=e.target.closest('button')?.dataset;
      if(!data)return;
      if(data.name!=null){sel=Number(data.name);render('已选「'+topics[sel].name+'」，找出它对应的提醒。')}
      else if(data.tip!=null && sel!==null){
        if(Number(data.tip)!==sel){render('再想想。'+topics[sel].intro);return}
        used.add(sel);sel=null;render(used.size===4?'全部配对成功！可以继续往下学了。':'配对成功！接着试下一组。');
      }
    };
    render('请选择考点。');
  }
register('genetics',4,'推演家系概率',root=>{
  const gen=['AA','Aa','aa'];
  root.innerHTML='<p>模拟常染色体隐性遗传。选父母基因型，观察系谱和四格表。假设完全外显，aa 表现该性状。</p>'+['父亲','母亲'].map(s=>'<label>'+s+'<select><option>AA</option><option selected>Aa</option><option>aa</option></select></label>').join('')+'<div class="pedigree"></div><div class="resultbox" role="status"></div>';
  function draw(){
    const [dad,mom]=[...root.querySelectorAll('select')].map(x=>x.value);
    const cells=[...dad].flatMap(a=>[...mom].map(b=>[a,b].sort().join('')));
    const count=v=>cells.filter(c=>c===v).length;
    const fill=v=>v==='aa'?'#233e47':v==='Aa'?'url(#halfFill)':'#fff';
    root.querySelector('.pedigree').innerHTML='<svg viewBox="0 0 300 198" width="100%" aria-label="父亲为方形，母亲为圆形，下方为四种等概率组合"><defs><linearGradient id="halfFill"><stop offset="50%" stop-color="#75d8c3"/><stop offset="50%" stop-color="white"/></linearGradient></defs><g stroke="#233e47" stroke-width="2"><path d="M97 23H203M150 23V67" /><rect x="67" y="8" width="30" height="30" fill="'+fill(dad)+'"/><circle cx="218" cy="23" r="16" fill="'+fill(mom)+'"/></g><g text-anchor="middle" font-size="15" fill="#183944"><text x="82" y="57">'+dad+'</text><text x="218" y="57">'+mom+'</text><text x="150" y="83">子代的四种组合</text>'+cells.map((v,i)=>'<g transform="translate('+(65+87*(i%2))+' '+(92+50*Math.floor(i/2))+')"><rect width="82" height="45" rx="9" fill="'+fill(v)+'" stroke="#233e47"/><text x="41" y="28" fill="'+(v==='aa'?'white':'#183944')+'">'+v+'</text></g>').join('')+'</g></svg>';
    root.querySelector('.resultbox').textContent=gen.map((g,i)=>['AA 正常纯合','Aa 携带','aa 表现'][i]+' '+25*count(g)+'%').join(' · ')+'。'+(count('aa')===4?'没有不表现该性状的子代。':'已知未表现时，携带概率为 '+count('Aa')+'/'+(4-count('aa'))+'。');
  }
  root.onchange=draw;draw();
});
register('histo',1,'辨认上皮切片',root=>{
  const names=['单层扁平','单层立方','单层柱状','假复层纤毛柱状','复层扁平'];
  let i=3;
  function draw(){
    let image='';
    const cell=(x,y,w,h,offset=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" fill="#f8c9d5" stroke="#a66b90"/><ellipse cx="'+(x+w/2)+'" cy="'+(y+h/2+offset)+'" rx="'+Math.min(w/3,7)+'" ry="'+Math.min(h/4,9)+'" fill="#795290"/>';
    for(let j=0;j<12;j++){
      let h=[11,24,68,80,26][i],x=6+j*24;
      if(i===3){
        image+=cell(x,38,15,80,j%2?11:-14)+cell(x+15,80,9,38);
        for(let n=0;n<4;n++)image+='<path stroke="#81517c" d="M'+(x+3*n)+' 38l2 -10"/>';
      }else image+=cell(x,118-h,24,h,i===2?15:0);
      if(i===4)image+=cell(x,69,24,23)+cell(x,53,24,16)+cell(x,44,24,9);
    }
    root.innerHTML='<p>观察切片示意图。下方深线是基膜，先找哪些细胞能碰到它，再判断表层形态。</p><svg viewBox="0 0 300 135" width="100%">'+image+'<path d="M5 120H295" stroke="#473563" stroke-width="4"/></svg><div class="tilebox">'+names.map((n,j)=>'<button data-answer="'+j+'">'+n+'</button>').join('')+'</div><div class="resultbox" role="status">选择相符的上皮类型。</div>';
    root.onclick=e=>{
      if(e.target.hasAttribute('data-next')){i=(i+1)%5;draw();return}
      if(!e.target.hasAttribute('data-answer'))return;
      root.querySelector('.resultbox').innerHTML=Number(e.target.dataset.answer)===i?'答对了！'+topics[i].intro+' <button data-next>换一张 →</button>':'再看看。'+topics[i].trap;
    };
  }
  draw();
});
register('immunity',2,'派出免疫细胞',root=>{
  const missions=[[0,'外周信息需要送到淋巴结，启动初始 T 细胞。'],[4,'B 细胞已经识别蛋白抗原，正在等待 T 细胞协助。'],[5,'应答进入效应阶段，需要大量分泌抗体。'],[1,'组织里还有细胞碎片，请派出常驻的清道夫。']];
  let n=0;
  function show(){
    root.innerHTML='<p>根据任务派出一种细胞。每次答对后接着完成下一项。</p><div class="tilebox">'+missions.map((m,j)=>'<b style="background:'+(j<n?'#a7e9d2':j===n?'#ffda55':'white')+'">'+(j<n?'✓':j+1)+'</b>').join('')+'</div><div class="resultbox" role="status">'+(missions[n]?.[1]||'分工完成！树突状细胞启动应答，辅助性 T 细胞提供帮助，浆细胞分泌抗体，巨噬细胞清理碎片。')+'</div>'+(n<4?'<div class="tilebox">'+[2,4,1,5,0,3].map(j=>'<button data-cell="'+j+'">'+topics[j].name+'</button>').join('')+'</div><p role="status"></p>':'');
  }
  root.onclick=e=>{
    if(!e.target.hasAttribute('data-cell'))return;
    const j=Number(e.target.dataset.cell);
    if(j===missions[n][0]){n++;show()}else root.lastChild.textContent=topics[j].name+'：'+topics[j].intro+' 再选一次。';
  };
  show();
});
register('itbase', 1, '八盏灯拼出一个字节', root=>{
  const weights=[128,64,32,16,8,4,2,1]
  root.innerHTML=`<p>点击开关点亮对应的位，把无符号数拼成 45，再试试点亮最高位。</p>
    <div style="display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:3px">${weights.map(w=>`<button type="button" aria-label="位权 ${w}" style="min-width:0;min-height:76px;padding:3px 0;border:2px solid #183251;border-radius:12px;color:#183251;display:grid;place-items:center">
      <small style="font-size:12px">${w}</small><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="#183251" stroke-width="2"/></svg><strong>0</strong></button>`).join('')}</div>
    <p aria-live="polite" style="line-height:1.8;overflow-wrap:anywhere"></p>`
  let x=5
  const keys=[...root.querySelectorAll('button')]
  function paint(){
    keys.forEach((key,i)=>{
      const on=!!(x&weights[i])
      key.setAttribute('aria-pressed',String(on))
      key.style.background=on?'#b3efd9':'#fffaf0'
      key.querySelector('circle').setAttribute('fill',on?'#ffce54':'#e0e5e8')
      key.querySelector('strong').textContent=on?'1':'0'
    })
    root.querySelector('[aria-live]').innerHTML=`<b>${weights.filter(w=>x&w).join(' + ')||'0'} = ${x}</b><br>十六进制 ${x.toString(16).toUpperCase().padStart(2,'0')}　按补码读为 ${x>127?x-256:x}<br>${x===45?'拼对了！试着只翻转最高位。':x===173?'最高位在补码中权重为 −128，所以得到 −83。':x<45?'还差 '+(45-x)+'，看看哪几盏灯能补齐。':'比 45 多了 '+(x-45)+'，试着熄灭较高位。'}`
  }
  keys.forEach((key,i)=>key.addEventListener('click',()=>{x^=weights[i];paint()}))
  paint()
});

register('compiler', 2, '跟着输入串走自动机', root=>{
  const style='padding:9px 14px;min-height:44px;background:#fff0ae;color:#183251;border:2px solid #183251;border-radius:12px'
  root.innerHTML=`<p>依次点 a、a、b，观察当前状态。双圈是接受态，再补一个 b 看看结果。</p>
    <svg width="100%" viewBox="0 0 340 164" role="img" aria-label="识别以 ab 结尾的自动机" style="display:block;max-width:520px;margin:auto"></svg>
    <div style="display:flex;gap:6px;flex-wrap:wrap">${['读 a','读 b','退一步','清空'].map(x=>`<button type="button" style="${style}">${x}</button>`).join('')}</div>
    <p style="overflow-wrap:anywhere;line-height:1.7" aria-live="polite"></p>`
  let input=''
  const buttons=root.querySelectorAll('button')
  function paint(){
    let s=0,prev=0
    for(const c of input){prev=s;s=c==='a'?1:s===1?2:0}
    const links=[
      [0,'b','M44 60 C7 14 100 14 68 60','68,60 69,49 78,55',56,19],
      [0,'a','M86 82 H140','140,82 130,77 130,87',112,72],
      [1,'a','M156 60 C119 14 212 14 180 60','180,60 181,49 190,55',168,19],
      [1,'b','M198 75 Q226 54 254 75','254,75 243,73 249,64',226,55],
      [2,'a','M254 91 Q226 114 198 91','198,91 209,93 203,102',226,121],
      [2,'b','M282 110 C282 165 58 165 58 110','58,110 53,121 63,121',170,162]]
    root.querySelector('svg').innerHTML=`<path d="M4 82H29m-8 -5 8 5-8 5" stroke="#183251" stroke-width="2" fill="none"/>`+links.map(([a,c,path,tip,x,y])=>{
      const active=prev===a&&input.endsWith(c)
      return `<g fill="${active?'#b44720':'#183251'}"><path d="${path}" fill="none" stroke="currentColor" style="color:${active?'#b44720':'#183251'}" stroke-width="${active?4:2}"/><polygon points="${tip}"/><text text-anchor="middle" x="${x}" y="${y}" font-size="16">${c}</text></g>`
    }).join('')+[58,170,282].map((x,i)=>`<circle cx="${x}" cy="82" r="27" stroke="#183251" stroke-width="2" fill="${i===s?'#a2ebce':'#fff3ba'}"/>${i===2?`<circle cx="${x}" cy="82" r="22" stroke="#183251" fill="none" stroke-width="2"/>`:''}<text x="${x}" y="88" text-anchor="middle" font-size="17" fill="#183251">q${i}</text>`).join('')
    root.querySelector('[aria-live]').textContent=`已读 ${input||'ε'}　当前 q${s}。${['没有匹配的后缀，暂不接受。','末尾为 a，再读 b 即可接受。','末尾为 ab，此时结束就接受。'][s]}`
    buttons[2].disabled=buttons[3].disabled=!input
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{input=i===0?input+'a':i===1?input+'b':i===2?input.slice(0,-1):'';paint()}))
  paint()
});

register('software', 4, '给选课类图标上多重性', root=>{
  const choices=['1','0..1','0..*','1..*']
  root.innerHTML=`<p>每条选课记录只属于一名学生。学生可以暂时不选课，也可以选多门。请在关联线两端选出多重性。</p>
    <svg viewBox="0 0 340 120" width="100%" role="img" aria-label="学生与选课记录之间的关联" style="display:block;max-width:540px;margin:auto"></svg>
    <div style="display:flex;gap:12px;flex-wrap:wrap">${['学生端','记录端'].map((name,i)=>`<label style="flex:1;min-width:100px">${name}<select style="display:block;width:100%;min-height:44px;border:2px solid #183251;border-radius:10px;background:#fffaf0;color:#183251;font-size:16px"><option value="">请选择</option>${choices.map(x=>`<option>${x}</option>`).join('')}</select></label>`).join('')}</div>
    <p aria-live="polite"></p>`
  const [a,b]=root.querySelectorAll('select')
  function paint(){
    root.querySelector('svg').innerHTML=`<g stroke="#183251" stroke-width="2"><path d="M92 65H226"/><rect x="4" y="25" width="88" height="80" rx="6" fill="#ffefac"/><rect x="226" y="25" width="110" height="80" rx="6" fill="#aff0d5"/><path d="M4 59H92 M226 59H336"/></g><g text-anchor="middle" font-size="15" fill="#183251"><text x="48" y="47">学生</text><text x="48" y="86">学号</text><text x="281" y="47">选课记录</text><text x="281" y="86">课程号、成绩</text><text x="119" y="55">${a.value||'?'}</text><text x="199" y="55">${b.value||'?'}</text><text x="159" y="87">关联</text></g>`
    root.querySelector('[aria-live]').textContent=!a.value?'从一条选课记录出发，它关联多少名学生？':a.value!=='1'?'学生端应表达恰好一名学生，不能省略，也不能有多名。':!b.value?'学生端正确。再从一名学生出发数选课记录。':b.value==='0..*'?'两端都正确。1 对应一名学生，0..* 允许零条或多条选课记录。':b.value==='1..*'?'还要允许没有选课的学生。':'学生可以选多门，记录数量的上限不能是 1。'
  }
  a.addEventListener('change',paint)
  b.addEventListener('change',paint)
  paint()
});

register('thermo', 3, '拖动终态，读出 p-V 图里的功', root=>{
  root.innerHTML=`<p>起点固定在 1 m³、100 kPa。拖动终态体积，比较理想气体两种准静态过程的曲线下面积。</p>
    <label>过程 <select style="min-height:42px;border:2px solid #183251;border-radius:10px;background:#fff0af;color:#183251;font-size:16px;padding:5px"><option>等温</option><option>定压</option></select></label>
    <svg width="100%" viewBox="0 0 356 218" role="img" aria-label="压力体积图，阴影面积表示边界功大小" style="display:block;max-width:540px;margin:auto"></svg>
    <label>终态体积 <output></output><input style="width:100%;margin:0;accent-color:#137961;min-height:36px" type="range" min="0.5" max="3" step="0.05" value="2"></label>
    <p aria-live="polite" style="line-height:1.75"></p>`
  const mode=root.querySelector('select'),slider=root.querySelector('input')
  function paint(){
    const v=+slider.value,iso=mode.selectedIndex===0
    const X=t=>42+93*t,Y=t=>181-0.73*(iso?100/t:100)
    const pts=(a,b)=>Array.from({length:61},(_,i)=>{const t=a+(b-a)*i/60;return X(t)+','+Y(t)}).join(' ')
    const work=100*(iso?Math.log(v):v-1)
    root.querySelector('output').textContent=v.toFixed(2)+' m³'
    root.querySelector('svg').innerHTML=`<rect x="42" y="26" width="279" height="155" fill="#fffaf0"/><polygon fill="${v<1?'#ffdb92':'#9de5c8'}" points="${X(1)},181 ${pts(1,v)} ${X(v)},181"/>
      <g font-size="12" fill="#183251"><text x="4" y="17">p / kPa</text><text x="312" y="215">V / m³</text>
      ${[50,100,150,200].map(p=>`<text x="37" y="${185-p*.73}" text-anchor="end">${p}</text><path d="M42 ${181-p*.73}h279" stroke="#183251" opacity=".22" stroke-dasharray="4 3"/>`).join('')}
      ${[0,.5,1,1.5,2,2.5,3].map(t=>`<text x="${X(t)}" y="198" text-anchor="middle">${t}</text>`).join('')}</g>
      <g fill="none" stroke="#183251"><path d="M42 26V181H333" stroke-width="2"/><polyline points="${pts(.5,3)}" stroke-width="1.5" stroke-dasharray="5 4"/><polyline points="${pts(1,v)}" stroke-width="3"/><path d="M135 181V108 M${X(v)} 181V${Y(v)}" stroke-dasharray="3 3"/></g>
      <circle cx="135" cy="108" r="5" fill="#ffcf4a" stroke="#183251" stroke-width="2"/><circle cx="${X(v)}" cy="${Y(v)}" r="5" fill="#188768" stroke="#183251" stroke-width="2"/>`
    root.querySelector('[aria-live]').innerHTML=`终压 ${(iso?100/v:100).toFixed(1)} kPa　<b>W = ${work.toFixed(2)} kJ</b><br>${iso?'100 × ln('+v+')':'100 × ('+v+' − 1)'}。${v>1?'向右膨胀，气体对外做正功。':v<1?'向左压缩，气体做负功。':'体积没变，边界功为零。'}`
  }
  slider.addEventListener('input',paint)
  mode.addEventListener('change',paint)
  paint()
});

register('motors', 3, '旋转磁场转一圈要多久', root=>{
  root.innerHTML=`<p>拖动时间，跟踪带圆点的北极。再调整极数，比较同样时间内磁场转过的角度。</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap">${[['频率',['50 Hz','60 Hz']],['总极数',['2 极','4 极','6 极','8 极']],['相序',['ABC','ACB']]].map(([name,items],i)=>`<label style="flex:1">${name}<select style="display:block;width:100%;min-width:75px;border:2px solid #183251;background:#fff1af;color:#183251;border-radius:10px;min-height:42px;font-size:15px">${items.map((v,j)=>`<option ${i===1&&j===1?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')}</div>
    <svg width="100%" viewBox="0 0 330 194" role="img" aria-label="磁极位置与同步转速" style="display:block;max-width:470px;margin:auto"></svg>
    <label>经过时间 <output></output><input type="range" min="0" max="80" step="0.5" value="10" style="width:100%;margin:0;accent-color:#137961;min-height:36px"></label>
    <p aria-live="polite"></p>`
  const [freq,pol,seq]=root.querySelectorAll('select'),time=root.querySelector('input')
  function paint(){
    const f=parseInt(freq.value,10),p=parseInt(pol.value,10)/2,d=seq.selectedIndex?-1:1
    const n=60*f/p,deg=d*360*f*(+time.value)/1000/p
    root.querySelector('output').textContent=time.value+' ms'
    root.querySelector('svg').innerHTML=`<circle cx="98" cy="98" r="86" fill="#fff9e7" stroke="#183251" stroke-width="3"/>
      <path d="M98 1V98" stroke="#183251" stroke-dasharray="4 4"/>
      ${Array.from({length:2*p},(_,i)=>{
        const a=(deg+180*i/p)*Math.PI/180,x=98+62*Math.sin(a),y=98-62*Math.cos(a)
        return `<circle cx="${x}" cy="${y}" r="18" fill="${i%2?'#afefd8':'#ffde78'}" stroke="#183251" stroke-width="2"/><text x="${x}" y="${y+5}" fill="#183251" font-size="15" text-anchor="middle">${i%2?'S':'N'}</text>${i===0?`<circle cx="${x}" cy="${y-11}" r="3" fill="#183251"/>`:''}`
      }).join('')}
      <g transform="rotate(${deg} 98 98)"><path d="M98 98V60m-5 7 5-7 5 7" stroke="#183251" stroke-width="3" fill="none"/></g>
      <circle cx="98" cy="98" r="5" fill="#183251"/>
      <g fill="#183251" font-size="14"><text x="198" y="46">${p} 对极</text><text x="198" y="77">${d===1?'顺时针':'逆时针'}</text><text x="198" y="107" font-size="17" font-weight="bold">${n} r/min</text><text x="198" y="139">转过 ${Math.abs(deg).toFixed(1)}°</text><text x="198" y="165">一圈 ${(1000*p/f).toFixed(2)} ms</text></g>`
    root.querySelector('[aria-live]').textContent=`同步转速 = 60 × ${f} ÷ ${p} = ${n} r/min。图中约定 ABC 顺时针，改变相序只改变方向。`
  }
  for(const sel of [freq,pol,seq]) sel.addEventListener('change',paint)
  time.addEventListener('input',paint)
  paint()
});

register('heat', 2, '双层墙的温度降在哪里', root=>{
  root.innerHTML=`<p>墙面积 2 m²，两侧表面为 80℃ 和 20℃。拖动第二层的厚度与导热系数，观察界面温度。折线表示墙内温度。</p>
    <svg width="100%" viewBox="0 0 346 174" role="img" aria-label="两层平壁温度分布" style="display:block;max-width:520px;margin:auto"></svg>
    <label>第二层厚度 <output></output><input type="range" min="20" max="150" value="50" step="5" style="width:100%;margin:0;accent-color:#137961;min-height:36px"></label>
    <label>第二层导热系数 <output></output><input type="range" min="0.05" max="1" step="0.05" value="0.25" style="width:100%;margin:0;accent-color:#137961;min-height:36px"></label>
    <p aria-live="polite" style="line-height:1.7"></p>`
  const [d,k]=root.querySelectorAll('input'),[od,ok]=root.querySelectorAll('output')
  function paint(){
    const r=+d.value/1000/(2*(+k.value)),q=60/(.1+r),t=80-q*.1,x=40+260*100/(100+(+d.value)),y=36+(80-t)*1.5
    od.textContent=d.value+' mm'
    ok.textContent=Number(k.value).toFixed(2)+' W/(m·K)'
    root.querySelector('svg').innerHTML=`<g stroke="#183251" stroke-width="2"><rect x="40" y="26" width="${x-40}" height="112" fill="#ffeaa0"/><rect x="${x}" y="26" width="${300-x}" height="112" fill="#b9efd7"/>
      <path d="M40 36L${x} ${y}L300 126" fill="none" stroke-width="3"/><circle cx="${x}" cy="${y}" r="5" fill="white"/></g>
      <g font-size="13" fill="#183251" text-anchor="middle"><text x="19" y="40">80℃</text><text x="323" y="130">20℃</text>
      <text x="${x}" y="17" font-weight="bold">界面 ${t.toFixed(1)}℃</text>
      <text x="${(40+x)/2}" y="158">100 mm</text><text x="${(x+300)/2}" y="158">${d.value} mm</text></g>`
    root.querySelector('[aria-live]').innerHTML=`第一层 λ = 0.5 W/(m·K)，热阻 0.100 K/W。<br>第二层热阻 ${r.toFixed(3)} K/W，<b>热流量 ${q.toFixed(1)} W</b>。<br>${Math.abs(r-.1)<1e-8?'热阻相等，各承担 30 K 温降。':(r>.1?'第二层':'第一层')+'热阻较大，承担的温降也更大。'}`
  }
  d.addEventListener('input',paint)
  k.addEventListener('input',paint)
  paint()
});
register('english',3,'把疑问句放进句子里',root=>{
  const items=[
    ['你知道她住在哪里吗？',['Do you know','where','she','lives'],'?','外层已经有 Do，where 后按主语、谓语排列。'],
    ['我想知道末班车何时离开。',['I wonder','when','the last bus','leaves'],'.','wonder 后跟疑问内容，整句仍然是陈述句。'],
    ['你能告诉我他为什么走了吗？',['Could you tell me','why','he','left'],'?','why 后用 he left，过去时间由 left 体现。']
  ];
  root.innerHTML='<p>根据中文，依次点选英文词块。选错时可以直接重选。</p><div class="case"></div><div class="board" style="margin:12px 0;padding:14px;border:2px solid #1f4050;background:#fff3c7;border-radius:14px;line-height:1.8;font-weight:bold" lang="en"></div><div class="choices" style="display:flex;gap:8px;flex-wrap:wrap"></div><p role="status"></p><button type="button" class="next">下一句 →</button>';
  let n=0,k=0;
  const q=s=>root.querySelector(s);
  function round(){
    k=0;
    const [cn,words,end,why]=items[n];
    q('.case').textContent=(n+1)+' / 3　'+cn;
    q('.next').disabled=true;
    q('.next').textContent=n===2?'再练一轮':'下一句 →';
    q('[role=status]').textContent='先找主句，再把疑问内容接在后面。';
    function show(){q('.board').textContent=words.map((w,i)=>i<k?w:'____').join(' ')+end}
    show();
    q('.choices').innerHTML=[[2,0,3,1],[3,2,1,0],[1,3,0,2]][n].map(i=>'<button type="button" lang="en" data-pos="'+i+'" style="min-height:44px;padding:8px 12px;border-radius:12px;color:#173747;background:#c6f5e4;border:2px solid #1f4050">'+words[i]+'</button>').join('');
    q('.choices').onclick=e=>{
      const b=e.target.closest('button');
      if(!b||b.disabled)return;
      if(+b.dataset.pos!==k){q('[role=status]').textContent=['先找表达提问或愿望的主句。','接下来要引出地点、时间或原因。','从句中先放主语，别急着选动词。','收尾需要谓语动词。'][k];return}
      k++;b.disabled=true;b.style.opacity='.45';show();
      q('[role=status]').textContent=k===4?'拼对了！'+why:['','主句就位，接下来找疑问词。','接下来找从句的主语。','补上谓语动词就完成了。'][k];
      q('.next').disabled=k!==4;
    };
  }
  q('.next').onclick=()=>{n=(n+1)%3;round()};round();
});
register('modern2',2,'一刀切开短语层次',root=>{
  const units=['仔细','检查','新','设备'];
  const rows=[['状中','仔细','检查新设备'],['动宾','检查','新设备'],['定中','新','设备']];
  root.innerHTML='<p>从最大的一层开始，点击词间的竖线，把“仔细检查新设备”逐层切开。</p><div class="cut" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;font-weight:bold;gap:3px"></div><p role="status">先想想“仔细”修饰的是哪一部分。</p><div class="tree"></div>';
  const q=s=>root.querySelector(s);
  let step=0;
  function paint(){
    q('.cut').innerHTML=step===3?'三层已拆完':units.map((x,i)=>i<step?'':(i===step?'':'<button type="button" aria-label="在'+x+'前切开" data-cut="'+i+'" style="font-size:18px;min-width:32px;min-height:44px;padding:0;border:2px solid #193b4e;border-radius:10px;background:#fff1ba;color:#193b4e">│</button>')+x).join('');
    const box=(x,y,w,txt,bg)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="32" rx="9" stroke="#193b4e" stroke-width="1.5" fill="'+bg+'"/><text x="'+(x+w/2)+'" y="'+(y+21)+'" font-size="14" fill="#193b4e" text-anchor="middle">'+txt+'</text>';
    let svg=box(3,4,294,units.join(''),'#fff1ba');
    for(let a=0;a<step;a++){
      const y=60+a*56, x=3+a*68, mid=(297+x)/2;
      svg+='<path d="M'+mid+' '+(y-24)+'v11 H'+(x+31)+'v13 M'+mid+' '+(y-13)+'H'+(mid+34)+'v13" fill="none" stroke="#193b4e" stroke-width="1.5"/>'+box(x,y,62,rows[a][1],'#bff2de')+box(x+68,y,226-a*68,rows[a][2],'#fff1ba')+'<text x="'+(x+31)+'" y="'+(y+50)+'" fill="#193b4e" font-size="13" text-anchor="middle">'+rows[a][0]+'</text>';
    }
    q('.tree').innerHTML='<svg role="img" aria-label="逐层拆分短语，已完成'+step+'层" width="100%" style="max-width:430px;display:block;margin:auto" viewBox="0 0 300 '+(42+56*step)+'">'+svg+'</svg>';
  }
  q('.cut').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(+b.dataset.cut!==step+1){q('[role=status]').textContent=step===0?'先保留“检查新设备”这个完整动作。':'“新设备”是完整的检查对象，先别切开。';return}
    q('[role=status]').textContent=['第一层是状中。“仔细”修饰整个动作。接下来分出动作和对象。','第二层是动宾。“检查”支配“新设备”。最后分出修饰语和中心语。','第三层是定中。“新”修饰“设备”。按状中、动宾、定中的顺序读图即可。'][step++];
    paint();
  };paint();
});
register('ancient2',6,'动手排一首五绝的平仄',root=>{
  root.innerHTML='<p>按五绝常格，只看四句的第二字。点击下方平仄按钮切换，试着同时满足两处“对”和一处“粘”。</p><div class="verse"></div><div class="tones" style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px"></div><p role="status"></p>';
  const bits=[0,0,1,1],q=s=>root.querySelector(s);
  q('.tones').innerHTML=bits.map((_,i)=>'<button type="button" data-i="'+i+'" style="padding:6px 0;min-height:48px;font-size:14px;color:#193b4e;border:2px solid #193b4e;border-radius:11px"></button>').join('');
  function draw(){
    let svg='',score=0;
    bits.forEach((v,i)=>{
      const y=22+42*i,btn=q('[data-i="'+i+'"]');
      btn.textContent='句'+(i+1)+' · '+'平仄'[v];btn.style.background=v?'#ffe9a2':'#aeedd9';
      svg+='<text x="20" y="'+(y+5)+'">句'+(i+1)+'</text>';
      for(let j=0;j<5;j++)svg+='<circle cx="'+(57+31*j)+'" cy="'+y+'" r="13" stroke="#193b4e" fill="'+(j===1?btn.style.background:'#fffdf3')+'"/><text x="'+(57+31*j)+'" y="'+(y+5)+'">'+(j===1?'平仄'[v]:'·')+'</text>';
      if(i<3){
        const ok=(v===bits[i+1])===(i===1);score+=Number(ok);
        svg+='<path d="M201 '+y+' h10 v42 h-10" stroke="#193b4e" fill="none"/><rect x="218" y="'+(y+8)+'" width="78" height="26" rx="9" stroke="#193b4e" fill="'+(ok?'#aeedd9':'#ffe9a2')+'"/><text x="257" y="'+(y+26)+'">'+(i===1?'粘 · 同':'对 · 异')+(ok?' ✓':' ×')+'</text>';
      }
    });
    q('.verse').innerHTML='<svg role="img" aria-label="各句第二字依次为'+bits.map(v=>'平仄'[v]).join('、')+'" width="100%" style="display:block;max-width:440px;margin:auto" viewBox="0 0 302 172" fill="#193b4e" text-anchor="middle" font-size="14">'+svg+'</svg>';
    q('[role=status]').textContent='符合 '+score+' / 3　'+(score===3?'这是'+'平仄'[bits[0]]+'起。第二字全部合规，还须另查其他字位和韵脚。':'一二、三四句的第二字相反，二三句的第二字相同。');
  }
  q('.tones').onclick=e=>{const b=e.target.closest('button');if(b){bits[+b.dataset.i]^=1;draw()}};draw();
});
register('literature',6,'把八部作品放回时间轴',root=>{
  const data=[['先秦','诗经','诗歌总集，分风雅颂'],['西汉','史记','司马迁写纪传体通史'],['东晋','桃花源记','陶渊明写渔人奇遇'],['唐','卖炭翁','白居易借事讽谕'],['北宋','赤壁赋','苏轼借主客问答说理'],['元','窦娥冤','关汉卿的杂剧'],['明','牡丹亭','汤显祖写杜丽娘还魂'],['清','儒林外史','吴敬梓讽刺士林']];
  root.innerHTML='<p>从先秦到清代，依次点选对应作品。点错可重试，时间轴按朝代排列。</p><div class="books" style="display:flex;flex-wrap:wrap;gap:5px"></div><p role="status">第 1 站 · 先秦，找一部诗歌总集。</p><div class="axis"></div>';
  const q=s=>root.querySelector(s);
  q('.books').innerHTML=[4,7,2,3,6,0,5,1].map(i=>'<button type="button" data-id="'+i+'" style="border:2px solid #193b4e;background:#fff1ba;color:#193b4e;border-radius:10px;padding:7px 10px;min-height:44px">'+data[i][1]+'</button>').join('');
  let n=0;
  function draw(){
    q('.axis').innerHTML='<svg role="img" aria-label="已完成'+n+'部作品的时代配对" width="100%" style="display:block;max-width:440px;margin:auto" viewBox="0 0 320 264" font-size="14" fill="#193b4e"><path d="M60 16V247" stroke="#193b4e" stroke-width="2"/>'+data.map(([era,book,hint],i)=>'<g transform="translate(0 '+(16+i*33)+')"><text x="3" y="5">'+era+'</text><circle cx="60" r="7" stroke="#193b4e" stroke-width="2" fill="'+(i<n?'#a0e6d2':i===n?'#ffda61':'white')+'"/><text x="78" y="5">'+(i<n?'《'+book+'》':i===n?'待选 · '+hint:'—')+'</text></g>').join('')+'</svg>';
  }
  q('.books').onclick=e=>{
    const b=e.target.closest('button');if(!b||b.disabled||n===8)return;
    const i=+b.dataset.id;
    if(i!==n){q('[role=status]').textContent='《'+data[i][1]+'》晚于'+data[n][0]+'。再找找与“'+data[n][2]+'”相符的作品。';return}
    b.disabled=true;b.style.background='#a0e6d2';
    q('[role=status]').textContent=data[n][0]+' · 《'+data[n][1]+'》配对成功。'+(++n===8?'八部作品都已归位。':'下一站是'+data[n][0]+'。');draw();
  };draw();
});
register('news',4,'改出一条准确的新闻标题',root=>{
  const sections=[['地点',['全校各馆','东区图书馆','西区自习室'],1,'原文只涉及东区图书馆。'],['时间',['即日起','本周每天','下周三起'],2,'公告发布日期和开始日期有别。'],['安排',['试行四周周三延时开放','永久通宵开放','每天提前闭馆'],0,'注意试行期限、频次与闭馆时间。']];
  root.innerHTML='<p>模拟公告写道“东区图书馆自下周三起，连续四周每逢周三延迟一小时闭馆。”调整三项用词，消除标题中的错误。</p><div class="edit"></div><div style="background:#fff2b9;border:2px solid #193b4e;border-radius:13px;padding:13px;margin-top:12px;color:#193b4e"><small>校报标题预览</small><div class="headline" style="font-size:18px;font-weight:700;line-height:1.65"></div></div><p role="status"></p>';
  const q=s=>root.querySelector(s);
  q('.edit').innerHTML=sections.map(([label,options],i)=>'<label style="display:block;margin-top:6px">'+label+'<select data-n="'+i+'" style="width:100%;max-width:100%;min-width:0;background:#fffdf5;color:#193b4e;min-height:44px;border:2px solid #193b4e;border-radius:9px;padding:5px">'+options.map((x,j)=>'<option value="'+j+'" '+(j===1&&i===2?'selected':'')+'>'+x+'</option>').join('')+'</select></label>').join('');
  function draw(){
    let headline='',errors=[];
    sections.forEach(([label,options,answer,reason],i)=>{
      const s=q('[data-n="'+i+'"]'),j=+s.value;
      if(j!==answer)errors.push(label+'有误，'+reason);
      s.style.background=j===answer?'#bcefdc':'#fffdf5';
      headline+=options[j];
    });
    q('.headline').textContent=headline;
    q('[role=status]').textContent=errors.length?'还有 '+errors.length+' 处待改。'+errors[0]:'三项都准确。标题保留了地点、起始时间、试行期限和每周频次。';
  }
  q('.edit').onchange=draw;draw();
});
register('socialpsych',4,'同样改选甲，动机有何不同',root=>{
  const situations=[
    ['我仍觉得乙对，可是怕被大家笑话。',1,'想避免排斥，即使私下仍不认可，也可能公开附和。'],
    ['我没看清图，同伴看过原件，我相信他们判断更准。',0,'同伴的判断被当成新的证据，动机是求准。'],
    ['主管明确下令按甲方案执行，我按命令做了。',2,'权威下达了直接命令，不能仅看同伴选择。'],
    ['一位同学私下请我替他选甲，我应他的请求改了。',3,'直接回应普通同伴的请求，属于顺从。']
  ];
  const names=['信息性影响','规范性影响','服从','顺从'],q=s=>root.querySelector(s);
  root.innerHTML='<p>小林原选乙，见四名同伴选甲，随后也改成了甲。切换他说的话，再判断这次改选的主要原因。</p><div class="group"></div><div class="cases" style="display:flex;gap:5px;flex-wrap:wrap"></div><p class="reason" style="border:2px solid #193b4e;background:#fff3c6;border-radius:11px;color:#193b4e;padding:12px"></p><div class="answers" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px"></div><p role="status"></p>';
  q('.group').innerHTML='<svg width="100%" style="display:block;max-width:420px;margin:auto" viewBox="0 0 300 82" role="img" aria-label="四人选甲，小林由乙改甲" fill="#193b4e" text-anchor="middle" font-size="14">'+[26,78,130,182,258].map((x,i)=>'<g transform="translate('+x+' 0)"><circle cy="16" r="12" stroke="#193b4e" stroke-width="2" fill="'+(i===4?'#ffdf78':'#bcefdc')+'"/><path d="M-20 51 Q-20 31 0 31 Q20 31 20 51Z" stroke="#193b4e" stroke-width="2" fill="'+(i===4?'#ffdf78':'#bcefdc')+'"/><text y="73">'+(i===4?'小林 乙→甲':'甲')+'</text></g>').join('')+'</svg>';
  const buttons=labels=>labels.map((s,i)=>'<button type="button" data-i="'+i+'" style="border:2px solid #193b4e;border-radius:10px;min-height:44px;font-size:14px;padding:6px 10px;background:#fffdf5;color:#193b4e">'+s+'</button>').join('');
  q('.cases').innerHTML=buttons(['情境一','情境二','情境三','情境四']);q('.answers').innerHTML=buttons(names);
  let scene=0;
  function pick(i){
    scene=i;q('.reason').textContent='“'+situations[i][0]+'”';
    root.querySelectorAll('.cases button').forEach((b,j)=>{b.style.background=i===j?'#bcefdc':'#fffdf5';b.setAttribute('aria-pressed',String(i===j))});
    root.querySelectorAll('.answers button').forEach(b=>b.style.background='#fffdf5');
    q('[role=status]').textContent='小林为什么改选？点选一种解释。';
  }
  q('.cases').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)};
  q('.answers').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    const [,answer,why]=situations[scene],ok=+b.dataset.i===answer;
    b.style.background=ok?'#bcefdc':'#ffe9a2';
    q('[role=status]').textContent=ok?'判断正确。'+why:'再看动机。'+['他提到的是证据和准确性。','他担心被人笑话。','注意发出指令者的身份。','这是同伴提出的直接请求。'][answer];
  };pick(0);
});
// 共用控件仅在本次互动的容器内查询，重置后随容器内容一起重新绑定。
function law99Panel(root, guide, controls, update) {
  root.innerHTML = `<div style="color:#193253;display:grid;gap:12px;line-height:1.65">
    <div>${guide}</div>
    <div style="display:grid;gap:10px">${controls.map(([name,options,value,min,step],i) =>
      `<label style="display:grid;gap:4px;min-width:0"><strong>${name} <span data-v="${i}"></span></strong>${
        Array.isArray(options) ? `<select data-l="${i}" style="color:#193253;background:#fff3bd;border:2px solid #193253;border-radius:10px;width:100%;font:inherit;min-height:44px;padding:6px">${options.map((s,j)=>`<option value="${j}" ${value===j?'selected':''}>${s}</option>`).join('')}</select>` :
        `<input data-l="${i}" type="range" min="${min??0}" max="${options}" step="${step??1}" value="${value}" style="width:100%;margin:0;min-height:30px;accent-color:#18564d">`}</label>`).join('')}</div>
    <div data-res aria-live="polite" style="padding:12px;background:#d7f7e9;border:2px solid #193253;border-radius:14px"></div></div>`;
  const inputs=controls.map((_,i)=>root.querySelector('[data-l="'+i+'"]'));
  const draw=()=>{
    const values=inputs.map((el,i)=>{
      if(typeof controls[i][5]==='function'){
        el.max=String(controls[i][5](inputs));
        if(Number(el.value)>Number(el.max)) el.value=el.max;
      }
      if(el.type==='range') root.querySelector('[data-v="'+i+'"]').textContent=el.value;
      return Number(el.value);
    });
    root.querySelector('[data-res]').innerHTML=update(...values);
  };
  inputs.forEach(el=>el.addEventListener('input',draw));
  draw();
}
function law99Bars(rows) {
  return `<svg viewBox="0 0 310 ${rows.length*50+4}" style="display:block;width:100%;max-width:470px;margin:5px auto" role="img" aria-label="${rows.map(r=>r[0]).join('，')}">${rows.map(([label,part,threshold],i)=>
    `<g transform="translate(3,${50*i})"><text x="0" y="15" font-size="14" fill="#193253">${label}</text><rect x="0" y="23" width="300" height="16" rx="6" fill="#fff8df" stroke="#193253" stroke-width="2"/><rect x="1" y="24" width="${298*part}" height="14" rx="5" fill="${i%2?'#78cdb3':'#ffd565'}"/>${threshold==null?'':`<path d="M${1+298*threshold},19v24" stroke="#193253" stroke-width="3"/>`}</g>`).join('')}</svg>`;
}
register('constitution',2,'镇人大选举计票台',root=>{
  law99Panel(root,'选区有 100 名选民，首轮选一席。移动滑块，看看为什么得票最多也可能落选。深色竖线标出一半。',[
    ['参加投票人数',100,60,1],['其中投给小林的票数（其余弃权）',60,30,0,1,items=>items[0].value]
  ],(n,a)=>{
    const passed=n>50, line=Math.floor(n/2)+1;
    return law99Bars([['参投 '+n+' 人 / 全体 100 人',n/100,.5],['小林 '+a+' 票 / 参投 '+n+' 人',a/n,.5]])+
      (passed?`<b>${a>=line?'小林首轮当选':'首轮无人当选'}</b><br>参投已过半。小林至少要获得 ${line} 票，${a>=line?'已经达到。':'还差 '+(line-a)+' 票。'}`:
      '<b>本次选举无效</b><br>须有 51 人或更多选民参加投票，再判断候选人是否过半。');
  });
});
register('civpro',5,'一笔货款走哪种程序',root=>{
  law99Panel(root,'基层法院受理简单货款纠纷，上一年度当地就业人员年平均工资为 10 万元。试试金额恰好为 5 万和 20 万时有什么区别。',[
    ['货款金额（万元）',25,8,1],['双方是否约定适用小额诉讼',['未约定','双方已约定']],['诉讼进展',['无其他排除情形','被告提出反诉']]
  ],(v,agreed,counter)=>{
    const result=counter?'反诉属于法定排除情形，不能适用小额诉讼。':v<=5?'金额不超过年平均工资的一半，依法适用小额诉讼。':v<=20?(agreed?'金额在可约定范围内，双方已有约定，可适用小额诉讼。':'金额超过一半但未超过两倍，双方约定后才可适用小额诉讼。'):'金额超过两倍，即使双方同意也不能适用小额诉讼。';
    return `<svg viewBox="0 0 310 86" style="width:100%;display:block" role="img" aria-label="五万元以内依法适用，五万以上至二十万可约定"><path d="M15 40H295" stroke="#193253" stroke-width="26"/><path d="M15 40H71" stroke="#81cdb7" stroke-width="22"/><path d="M71 40H239" stroke="#ffda6e" stroke-width="22"/><path d="M239 40H295" stroke="#fff4dc" stroke-width="22"/><path d="M${15+11.2*v} 29l-7 -12h14z" fill="#193253"/><g font-size="14" text-anchor="middle" fill="#193253"><text x="43" y="45">法定</text><text x="155" y="45">可约定</text><text x="267" y="45">超额</text><text x="71" y="74">5 万</text><text x="239" y="74">20 万</text></g></svg><b>${result}</b><br>先检查排除情形，再算 10 × 50% 和 10 × 2 两条金额线。适用小额诉讼时一审终审。`;
  });
});
register('crimpro',3,'模拟法庭的证据审查',root=>{
  law99Panel(root,'一起公诉案进入庭审。改变供述的取得方式和其余证据状况，按顺序判断能否定罪。',[
    ['被告人的供述',['经查系刑讯逼供取得','自愿作出且查证属实','没有供述']],['其余证据',['没有其他证据','仅能证明被告去过现场','已独立证明全部定罪事实并排除合理怀疑']]
  ],(a,b)=>{
    const valid=a===1, enough=b===2;
    return `<b>第一步 · 审查供述</b><br>${['非法取得，应当排除。','依法取得，可以纳入全案审查。','没有供述，仍须审查其余证据。'][a]}<br><b>第二步 · 衡量全案证据</b><br>${enough?'其他证据已经确实、充分。':b===1?'到过现场不能独立证明实施行为，假设仍有其他合理解释。':valid?'只剩一份供述，缺少其他证据。':'没有可用证据证明指控。'}<div style="margin-top:8px;padding:9px;border:2px solid #193253;border-radius:10px;background:#fff3bd"><b>${enough?'可以依法定罪':'不能定罪'}</b>　${enough?'定罪不以取得供述为必要条件。':'审理终结仍证据不足，应作无罪判决。'}</div>`;
  });
});
register('econlaw',4,'消费纠纷退赔账单',root=>{
  law99Panel(root,'网购自用普通背包，已退货并确认全额退款。切换退货原因，看看哪种情况可以另要三倍价款。忽略运费和其他损失。',[
    ['实付金额（元）',500,120,10],['退货原因',['商家故意以旧充新，已认定欺诈','七日内无理由退货','普通质量问题，未构成欺诈']]
  ],(price,kind)=>{
    const triple=3*price,extra=kind?0:Math.max(500,triple),sum=extra+price;
    return `<b>可取得合计 ${sum} 元</b>${law99Bars([['返还价款 '+price+' 元',price/sum],['增加赔偿 '+extra+' 元',extra/sum]])}${kind?'本题没有认定消费欺诈，不能仅凭退货主张欺诈增赔。':`价款三倍为 ${triple} 元，${triple<500?'不足 500 元，按 500 元增加赔偿。':'已达到 500 元，按三倍增加赔偿。'}退款和增赔分开计算。`}`;
  });
});
register('hr',3,'客服招聘评分室',root=>{
  law99Panel(root,'两名候选人的实操与面试成绩分别为甲 90、70，乙 80、90。为不同岗位试定选拔规则，看看门槛和权重怎样影响结果。',[
    ['实操权重（%）',100,60,0,5],['最低实操分数',['不设门槛','至少 85 分','至少 95 分']]
  ],(w,t)=>{
    const min=[0,85,95][t],a=70+.2*w,b=90-.1*w;
    const label=min>90?'两人都未达标，继续招聘':min>80?'仅甲达到门槛，推荐甲':a===b?'两人同分，按预设规则加试':a>b?'推荐甲':'推荐乙';
    return `面试权重为 ${100-w}%。先看门槛，再按加权总分比较。${law99Bars([['甲 · '+a.toFixed(1)+' 分'+(90<min?'（实操未达标）':''),a/100],['乙 · '+b.toFixed(1)+' 分'+(80<min?'（实操未达标）':''),b/100]])}<b>${label}</b><br>总分＝实操分 × ${w}% ＋ 面试分 × ${100-w}%。真实招聘应事前确定同一岗位的标准。`;
  });
});
register('edresearch',4,'给教学实验找漏洞',root=>{
  law99Panel(root,'研究自测与重读的效果。第一组从 60 分升到 78 分，第二组从 70 分升到 80 分。改变研究方案，看看哪些解释仍然成立。',[
    ['分组方式',['学生自选复习方式','学生随机分派到两组']],['授课教师',['自测组由名师教，重读组由新手教','两组由同一教师按统一方案授课']],['成绩比较',['只看后测','比较两组前后变化']]
  ],(r,t,d)=>{
    const tips=[];
    if(!r) tips.push('学生自选可能让学习动机影响分组，可改为随机分派。');
    if(!t) tips.push('教师与方法绑定，无法分离教师差异，可统一教师条件。');
    if(!d) tips.push('两组起点不同，补看前测和进步幅度。');
    return (d?law99Bars([['自测组提高 18 分',18/20],['重读组提高 10 分',10/20]])+'<b>自测组多进步 8 分</b>':law99Bars([['自测组后测 78 分',.78],['重读组后测 80 分',.8]])+'<b>重读组后测高 2 分</b>')+`<div style="margin-top:8px">${tips.length?tips.join('<br>'):'已改善分组、教师和比较方式。因果解释更有依据，仍需检查样本大小、流失和不确定性。'}</div>`;
  });
});

  return chosen;
})();
