// 首页筛选课程，章节页和手机目录共用同一个搜索框。
(() => {
  const catalog = document.getElementById('catalog');
  const current = document.body.dataset.subject || (catalog ? '' : 'analog');
  const gated = document.body.classList.contains('gated');
  const cards = [...document.querySelectorAll('#catalog article')];
  const clean = s => s.normalize('NFKC').toLowerCase().replace(/[\s()·、，,。._\-]/g,'')
    .replaceAll('傅立叶','傅里叶').replaceAll('拉氏变换','拉普拉斯变换')
    .replaceAll('罗必达','洛必达');
  const nums = '一二三四五六七八九十';
  const rows = [];
  const add = (course,chapter,unit,label,context,words='',body='')=>{
    rows.push({course,chapter,unit,label,context,words:clean(label+' '+words),body:clean(body)});
  };
  for(const course of studyIndex){
    course.keys=[course.title,...course.aliases.split(' ')].map(clean);
    add(course,0,0,course.title,course.chapters.length+' 章 · '+course.chapters.length*6+' 个知识点');
    course.chapters.forEach(({name,short,units},i)=>{
      const chapter = i+1, prefix = course.title+' · 第'+chapter+'章';
      add(course,chapter,0,name,prefix,short+' 第'+nums[i]+'章 第'+chapter+'章');
      units.forEach(([unit,body],j)=>add(course,chapter,j+1,unit,prefix+' · 第'+(j+1)+'节','',body));
    });
    add(course,-1,0,'考前总复习',course.title,'自测 抽背 综合题');
  }
  const search = document.createElement('div');
  search.className='study-find';
  search.setAttribute('role','search');
  search.innerHTML='<div class="find-bar"><svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input type="search" aria-label="搜索学科、章节或知识点" placeholder="搜学科、章节或知识点" autocomplete="off" maxlength="80" enterkeyhint="search" aria-controls="find-results"><button type="button" aria-label="清空搜索" hidden>✕</button></div><div id="find-results" hidden><div class="find-status" role="status"></div><div class="find-links"></div></div>';
  const input=search.querySelector('input'), clear=search.querySelector('button');
  const panel=search.querySelector('#find-results'), status=search.querySelector('.find-status'), list=search.querySelector('.find-links');
  const anchor=catalog || document.querySelector('.course');
  if(catalog){
    input.placeholder='搜学科、章节或知识点，如「高数」「卷积」';
    anchor.before(search);
  }else{
    anchor.after(search);
    const modal=document.getElementById('modal');
    document.getElementById('menu').addEventListener('click',()=>{
      document.getElementById('body').prepend(search);
      update();
    });
    modal.addEventListener('close',()=>{
      // 快速切换弹窗时，前一次关闭事件可能晚于本次打开。
      if(!modal.open && modal.contains(search)){anchor.after(search);reset()}
    });
  }

  // 闯关只跳到已开放的内容。模电保留原有的进度键。
  function route({course,chapter,unit}){
    const folder=course.folder, file=chapter<0?'review.html':course.chapters[Math.max(0,chapter-1)].file;
    let target=unit, hint='';
    if(gated && unit>1){
      const key=folder==='analog'?'modian-gate-'+chapter:folder+':第'+nums[chapter-1]+'章?mode=challenge';
      let limit=1;
      try {limit+=JSON.parse(localStorage.getItem(key))?.read?.length || 0} catch {}
      if(folder===current && document.querySelector('.course [aria-current]').getAttribute('href').split('?')[0]===file)limit=read.length+1;
      if(unit>limit){target=limit;hint='先过第 '+limit+' 关'}
    }
    return {url:(catalog?'':'../')+folder+'/'+file+(gated?'?mode=challenge':'?mode=all')+(target?'#unit'+target:''),hint};
  }
  function update(){
    const query=clean(input.value);
    clear.hidden=!input.value;
    panel.hidden=!query;
    list.replaceChildren();
    if(!query){cards.forEach(card=>card.hidden=false);return}
    const matches=[];
    for(const row of rows){
      const {course,chapter,words,body}=row;
      const prefix=course.keys.filter(k=>query.startsWith(k)).sort((a,b)=>b.length-a.length)[0];
      const term=prefix?query.slice(prefix.length):query;
      let rank;
      if(!chapter){
        if(course.keys.some(k=>k.includes(query)))rank=0;
      }else if(!term){
        if(!catalog && !row.unit)rank=2;
      }else if(words.includes(term)){
        rank=clean(row.label)===term?1:2;
      }else if(term.length>=2 && body.includes(term))rank=3;
      if(rank!==undefined)matches.push({row,rank});
    }
    matches.sort((a,b)=>a.rank-b.rank || Number(b.row.course.folder===current)-Number(a.row.course.folder===current));
    const folders=new Set(matches.map(m=>m.row.course.folder));
    cards.forEach((card,i)=>card.hidden=!folders.has(studyIndex[i].folder));
    const links=matches.filter(m=>!catalog || m.row.chapter);
    status.textContent=!matches.length?'没找到相关内容，试试「线代」「二极管」或「积分」':
      (catalog?'找到 '+folders.size+' 门课'+(links.length?' · '+links.length+' 条相关内容':''):'找到 '+links.length+' 条结果')+
      (links.length && !gated?' · 点击直达讲义':'');
    for(const {row} of links){
      const {url,hint}=route(row);
      const link=document.createElement('a');
      link.href=url;
      const name=document.createElement('b'), detail=document.createElement('small'), tag=document.createElement('span');
      name.textContent=row.label;
      detail.textContent=row.context;
      tag.textContent=hint || (row.chapter===0?'进入课程 ↗':'↗');
      if(hint)tag.className='find-lock';
      link.append(name,detail,tag);
      link.addEventListener('click',event=>{
        if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
        if(!catalog && link.pathname===location.pathname && link.search===location.search && link.hash){
          event.preventDefault();
          document.getElementById('modal').close();
          reset();
          if(link.hash!==location.hash)history.pushState(null,'',link.hash);
          go(Number(link.hash.slice(5))-1);
        }
      });
      list.append(link);
    }
    list.scrollTop=0;
  }
  function reset(){input.value='';update()}
  input.addEventListener('input',update);
  clear.addEventListener('click',()=>{reset();input.focus()});
  search.addEventListener('keydown',event=>{
    if(event.isComposing)return;
    if(event.key==='Escape' && input.value){event.preventDefault();reset();input.focus()}
    if(event.target===input && event.key==='Enter'){
      event.preventDefault();
      const first=list.querySelector('a')||catalog?.querySelector('article:not([hidden]) .actions a:last-child');
      first?.click();
    }
    if(event.key==='ArrowDown'||event.key==='ArrowUp'){
      const next=event.key==='ArrowDown';
      const result=event.target.closest('.find-links a');
      const node=result?(next?result.nextElementSibling:result.previousElementSibling||input):next?list.firstElementChild:null;
      if(node){event.preventDefault();node.focus()}
    }
  });
  window.addEventListener('pageshow',update);
  update();
})();
