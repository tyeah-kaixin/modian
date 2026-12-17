// 学生可以前后翻看每一步，屏幕上的数据来自例题的运行记录。
(() => {
  const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  function frame(name,step){
    const frames=window.pythonSteps[name];
    const [line,values,out,scope]=frames[step];
    const current=scope.endsWith('Error')?'第 '+line+' 行触发 '+scope:
      line?'即将执行第 '+line+' 行'+(scope==='<module>'?'':' · '+scope):
      scope==='<module>'?'运行结束':scope;
    const data=Object.entries(values).map(([k,v])=>k+' = '+v).join('\n');
    return '<strong>'+escape(current)+'</strong><p>'+escape(data||'当前还没有可显示的变量')+'</p>'+
      '<small>已打印</small><p>'+escape(out||'暂无输出')+'</p>';
  }
  window.tutorialDemo=name=>window.pythonSteps[name]?
    '<div class="sql-trace py-trace" data-trace="'+name+'" data-step="0"><b>单步看程序</b><p>先猜下一行会改变什么，再点“下一步”核对。</p>'+
    '<div aria-live="polite">'+frame(name,0)+'</div>'+
    '<button type="button" disabled>上一步</button><button type="button">下一步</button><span>1 / '+window.pythonSteps[name].length+'</span></div>':'';
  document.addEventListener('click',e=>{
    const button=e.target.closest('.py-trace button');
    if (!button) return;
    const box=button.parentElement,name=box.dataset.trace,frames=window.pythonSteps[name];
    const [prev,next]=box.querySelectorAll('button');
    const step=Number(box.dataset.step)+(button===prev?-1:1);
    if(step<0||step>=frames.length)return;
    box.dataset.step=step;
    box.querySelector('div').innerHTML=frame(name,step);
    box.querySelector('span').textContent=(step+1)+' / '+frames.length;
    prev.disabled=step===0;
    next.disabled=step===frames.length-1;
    const code=box.closest('.tutorial-example').querySelector('.tutorial-code');
    if(!code)return;
    code.innerHTML=code.textContent.split('\n').map((s,i)=>frames[step][0]===i+1?'<mark>'+escape(s)+'</mark>':escape(s)).join('\n');
  });
})();
