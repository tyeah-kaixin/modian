// 第一角画法中，主视图和俯视图长对正，俯视图和左视图的宽经折转后相等。
(() => {
  const hints = [
    '长变了，主视图与俯视图的右边界一起移动。沿着竖虚线看，两图的左右边界始终对齐。',
    '宽变了，俯视图的下边界和左视图的右边界一起移动。顺着虚线拐过斜线，能把俯视图上的宽转到左视图。',
    '高变了，主视图和左视图的上边界一起移动。俯视图里看不到高度。'
  ];
  function diagram([l,w,h],active) {
    const x=22+l*2, y=109-h*2, b=149+w*2, r=190+w*2;
    const line=(d,k)=>'<path d="'+d+'" stroke="'+(k===active?'#c34b16':'#2e645a')+'" stroke-width="'+(k===active?3:1.6)+'"/>';
    return `<svg viewBox="0 0 300 245" width="100%" role="img" aria-label="长方体的三面投影，主视图下方是俯视图，右边是左视图">
      <g stroke="#668b87" stroke-dasharray="4 3" fill="none">
        <path d="M22 109V149 M${x} 109V149 M${x} ${y}H190 M${x} 109H190 M${x} 149H190V109 M${x} ${b}H${r}V109"/>
        <path d="M182 141l98 98" stroke-dasharray="none"/></g>
      <g fill="#f1faf7" stroke="#2e645a" stroke-width="1.6">
        <rect x="22" y="${y}" width="${2*l}" height="${2*h}"/><rect x="22" y="149" width="${2*l}" height="${2*w}"/>
        <rect x="190" y="${y}" width="${2*w}" height="${2*h}"/></g>
      ${line('M22 '+y+'H'+x+' M22 '+b+'H'+x,0)}
      ${line('M'+x+' 149V'+b+' M190 '+y+'H'+r,1)}
      ${line('M22 109V'+y+' M'+r+' 109V'+y,2)}
      <g font-size="13" fill="#153b39" text-anchor="middle">
        <text x="${22+l}" y="${114-h}">主视图</text><text x="${190+w}" y="${114-h}">左视图</text>
        <text x="${22+l}" y="${154+w}">俯视图</text><text x="230" y="224">45° 转宽</text>
      </g></svg>`;
  }
  window.tutorialDemo=name=>name==='三等关系'?
    '<div class="views-demo"><b>试着画一个长方体</b><p>拖动一个尺寸，观察哪两张图一起变。橙线标出这个尺寸。</p>'+
    ['长','宽','高'].map((label,i)=>'<label>'+label+' <input type="range" aria-label="'+label+'" min="24" max="'+[72,43,45][i]+'" value="'+[70,40,25][i]+'"> <output>'+[70,40,25][i]+' mm</output></label>').join('')+
    '<div>'+diagram([70,40,25],0)+'</div><p aria-live="polite">'+hints[0]+'</p></div>':'';
  document.addEventListener('input',e=>{
    const box=e.target.closest('.views-demo');
    if (!box) return;
    const sliders=[...box.querySelectorAll('input')],i=sliders.indexOf(e.target);
    e.target.nextElementSibling.textContent=e.target.value+' mm';
    box.querySelector('div').innerHTML=diagram(sliders.map(s=>s.valueAsNumber),i);
    box.lastElementChild.textContent=hints[i];
  });
})();
