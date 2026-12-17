/* 每门课只加载自己的讲义，按章节和知识点顺序对应。 */
function tutorialFor(i) {
  const chapterRows = window.courseTutorial?.[Number(document.querySelector('script[data-tutorial]').dataset.tutorial)-1];
  const row = chapterRows?.[i];
  if (!row) return '';
  const [, concept, question, steps, transfer, reason, extra = {}] = row;
  const math = ['analog','signals','digital','physics','calculus','linear','calculus2','probability','circuits',
    'control','mechanics','complex','dsp','materials','communication','design','numerical','fluids','operations',
    'highfreq','fields','power','micro','macro','statistics','econometrics','thermo','heat','motors'].includes(document.body.dataset.subject || 'analog');
  const escape = str => {
    const text = str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    if (['c-language','database','mcu','python','java','cpp'].includes(document.body.dataset.subject) && text.includes('\n')) {
      const [lead,...lines] = text.split('\n');
      return lead+'<code class="tutorial-code">'+lines.join('\n')+'</code>';
    }
    return math ? text.replace(/([A-Za-zΑ-ω])_([A-Za-z0-9]+)/g,'$1<sub>$2</sub>')
      .replace(/([a-zA-Z0-9)])\^\(([^()]+)\)/g,'$1<sup>$2</sup>') : text;
  };
  // 开头已经显示过的导语无需在正文重复，仍保留讲义中的计算条件。
  const lead = typeof topics === 'undefined' ? '' : topics[i]?.intro || '';
  const body = lead && concept.startsWith(lead) && concept.length > lead.length
    ? concept.slice(lead.length) : concept;
  // 解题方法在本章首次出现时完整显示，后面各节仍可就地回看。
  const common = extra.method && body.includes(extra.method) &&
    chapterRows.slice(0,i).some(item => item[6]?.method === extra.method) ? extra.method : '';
  const parts = (common ? body.replace(common,'') : body).split(/(?<=。)/).filter(Boolean);
  let paragraphs = [''];
  for (const part of parts) {
    if (paragraphs.at(-1).length >= 52) paragraphs.push('');
    paragraphs[paragraphs.length-1] += part;
  }
  const quiz = extra.choices ? '<div class="tutorial-choices" role="group" aria-label="变式题选项">'+
    extra.choices.map((text,k)=>'<button type="button" aria-pressed="false" data-answer="'+
      (k===extra.correct)+'">'+escape(text)+'</button>').join('')+
    '</div><div role="status" class="tutorial-feedback"></div>' : '';
  const review = extra.review ? '<div class="tutorial-review"><h3>本章易错题</h3><p>'+
    escape(extra.review[0])+'</p><details><summary>看推理过程</summary><p>'+
    escape(extra.review[1])+'</p></details></div>' : '';
  return '<section class="tutorial" aria-label="自学讲义"><div class="tutorial-basics">'+
    paragraphs.filter(Boolean).map(s=>'<p>'+escape(s)+'</p>').join('')+
    (common ? '<details class="tutorial-method"><summary>回看本章解题方法</summary><p>'+escape(common)+'</p></details>' : '')+'</div>'+
    '<div class="tutorial-example"><h3>跟着做一遍</h3><p class="tutorial-question">'+escape(question)+'</p>'+
    (window.tutorialDemo?.(row[0]) || '')+
    '<div class="tutorial-tools"><button type="button" data-rehearse>遮住步骤自测</button>'+
    '<button type="button" data-uncover hidden>看第 1 步</button></div>'+
    '<ol class="tutorial-solution" aria-live="polite">'+steps.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol></div>'+
    '<div class="tutorial-transfer"><h3>换个条件试试</h3><p>'+escape(transfer)+'</p>'+quiz+
    '<details><summary>核对答案和思路</summary><p>'+escape(reason)+'</p></details>'+review+'</div></section>';
}

// 自测只影响本节的显示，默认直接给出完整解答，不写入闯关进度。
document.addEventListener('click', event => {
  const button = event.target.closest('.tutorial-tools button, .tutorial-choices button');
  if (!button) return;
  const group = button.parentElement;
  if (group.classList.contains('tutorial-choices')) {
    const correct = button.dataset.answer === 'true';
    for (const option of group.children) option.setAttribute('aria-pressed', String(option === button));
    group.nextElementSibling.textContent = correct ? '答对了，看看判断依据。' : '再想想，也可以直接展开解析。';
    group.parentElement.querySelector('details').open = correct;
    return;
  }
  const [toggle, next] = group.children;
  const steps = Array.from(group.nextElementSibling.children);
  if (button === toggle) {
    const hide = next.hidden;
    steps.forEach(step => step.hidden = hide);
  } else {
    const first = steps.find(step => step.hidden);
    if (first) first.hidden = false;
  }
  const index = steps.findIndex(step => step.hidden);
  next.hidden = index < 0;
  toggle.textContent = next.hidden ? '遮住步骤自测' : '显示全部步骤';
  if (!next.hidden) next.textContent = '看第 '+(index+1)+' 步';
  else if (button === next) toggle.focus({preventScroll:true});
});
