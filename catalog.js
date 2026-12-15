const courses=[
  {folder:'analog', title:'模拟电子技术', count:7, color:'#afe4d9', topics:'二极管、放大电路、运算放大器、反馈与直流电源'},
  {folder:'signals', title:'信号与系统', count:4, color:'#c2e5ff', topics:'时域分析、频域分析、复频域分析、信号采样与恢复'}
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
