/* 每门课只加载自己的讲义，按章节和知识点顺序对应。 */
function tutorialFor(i) {
  const row = window.courseTutorial?.[Number(document.querySelector('script[data-tutorial]').dataset.tutorial)-1]?.[i];
  if (!row) return '';
  const [, concept, question, steps, transfer, reason] = row;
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
  const parts = concept.split(/(?<=。)/).filter(Boolean);
  let paragraphs = [''];
  for (const part of parts) {
    if (paragraphs.at(-1).length >= 52) paragraphs.push('');
    paragraphs[paragraphs.length-1] += part;
  }
  return '<section class="tutorial" aria-label="自学讲义"><div class="tutorial-basics">'+
    paragraphs.map(s=>'<p>'+escape(s)+'</p>').join('')+'</div>'+
    '<div class="tutorial-example"><h3>跟着做一遍</h3><p class="tutorial-question">'+escape(question)+'</p>'+
    (window.tutorialDemo?.(row[0]) || '')+
    '<ol>'+steps.map(step=>'<li>'+escape(step)+'</li>').join('')+'</ol></div>'+
    '<div class="tutorial-transfer"><h3>换个条件试试</h3><p>'+escape(transfer)+'</p>'+
    '<details><summary>核对答案和思路</summary><p>'+escape(reason)+'</p></details></div></section>';
}
