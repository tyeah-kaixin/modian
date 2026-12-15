const courses=[
  {folder:'analog', title:'模拟电子技术', count:7, aliases:'模电 模拟电路 模拟电子技术基础', color:'#afe4d9', topics:'二极管、放大电路、运算放大器、反馈与直流电源'},
  {folder:'signals', title:'信号与系统', count:4, aliases:'信号 信号系统 信号与系统分析', color:'#c2e5ff', topics:'时域分析、频域分析、复频域分析、信号采样与恢复'},
  {folder:'digital', title:'数字电子技术', count:5, aliases:'数电 数字电路 数字电子技术基础', color:'#ffd8a4', topics:'逻辑化简、门电路、组合逻辑、触发器与时序分析'},
  {folder:'physics', title:'大学物理', count:10, aliases:'大物 物理 大学物理学', color:'#d7d3ff', topics:'力学、热学、电磁学、波动光学、相对论与量子物理'},
  {folder:'calculus', title:'高等数学（上）', count:6, aliases:'高数 高数上 高等数学上册 微积分 微积分上', color:'#ffd3cc', topics:'极限与连续、微分、中值定理、积分与微分方程'},
  {folder:'linear', title:'线性代数', count:6, aliases:'线代 线性代数', color:'#d9eda8', topics:'行列式、矩阵、方程组、向量、特征值与二次型'}
];
const icons={cup:'M6 3H18V9A6 6 0 0 1 6 9ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V20M7 21H17',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21'};
const icon=key=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';
document.getElementById('catalog').innerHTML=courses.map(({folder,title,count,color,topics})=>`
  <article aria-label="${title}">
    <img width="490" height="180" style="background:${color}" src="${folder}/cover.svg" alt="">
    <section>
      <div class="meta"><span>${count} 章 · ${count*6} 个知识点</span><a href="${folder}/review.html?mode=all">考前总复习 ↗</a></div>
      <h2>${title}</h2>
      <p>${topics}</p>
      <div class="actions">
        <a href="${folder}/index.html?mode=challenge">${icon('cup')}闯关模式</a>
        <a href="${folder}/index.html?mode=all">${icon('book')}全部展示</a>
      </div>
    </section>
  </article>`).join('');
