(() => {
  const strip = document.createElement('div');
  strip.className = 'demo-jumps';
  document.getElementById('switchline').before(strip);
  for (const demo of document.querySelectorAll('#stage .xp,#stage .motion-note')) {
    const unit = demo.closest('article');
    const button = document.createElement('button');
    button.type = 'button';
    const name = demo.classList.contains('xp') ? demo.querySelector('h3').textContent : unit.getAttribute('aria-label');
    // 入口跟随闯关解锁，不跳过尚未通过的小节。
    const update = () => {
      button.disabled = unit.hidden;
      button.textContent = (unit.hidden ? '第 '+unit.id.slice(4)+' 节解锁 · ' : '▶ 看动态演示 · ') + name;
    };
    new MutationObserver(update).observe(unit,{attributes:true,attributeFilter:['hidden']});
    update();
    button.onclick = () => {
      demo.tabIndex = -1;
      demo.focus({preventScroll:true});
      demo.scrollIntoView({block:'start',behavior:'instant'});
    };
    strip.append(button);
  }
})();
