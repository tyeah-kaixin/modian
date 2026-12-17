// 首页筛选课程，章节页和手机目录共用同一个搜索框。
(() => {
  const catalog = document.getElementById('catalog');
  const current = document.body.dataset.subject || (catalog ? '' : 'analog');
  const gated = document.body.classList.contains('gated');
  const cards = [...document.querySelectorAll('#catalog article')];
  const categoriesBar=document.getElementById('categories');
  let selected='';
  const school=document.getElementById('school');
  if(school){
    for(const name of Object.keys(faculties))school.add(new Option(name,name));
    school.onchange=()=>choose('');
  }
  function excluded(folder){
    return (selected && !categories[selected].includes(folder)) ||
      (school?.value && !faculties[school.value].includes(folder));
  }
  function showCards(folders){
    let visible=0;
    for(const card of cards){
      const folder=card.dataset.folder;
      card.hidden=Boolean(excluded(folder) || folders && !folders.has(folder));
      if(!card.hidden)visible++;
    }
    if(catalog)document.getElementById('count').textContent=visible+' 门';
  }
  function choose(name){
    selected=name;
    for(const button of categoriesBar.children)button.setAttribute('aria-pressed',!school?.value && button.dataset.filter===selected);
    update();
  }
  const clean = s => s.normalize('NFKC').toLowerCase().replace(/[\s()·、，,。._\-]/g,'')
    .replaceAll('傅立叶','傅里叶').replaceAll('拉氏变换','拉普拉斯变换')
    .replaceAll('罗必达','洛必达');
  const nums = '一二三四五六七八九十';
  const rows = [];
  const scriptURL = new URL(document.currentScript.src);
  let loading = false;
  // 课程目录和知识点标题可以立即搜索，讲义正文只在使用搜索时读取。
  function loadTutorials(){
    if(loading)return;
    loading=true;
    const script=document.createElement('script');
    script.src=new URL('tutorial-index.js'+scriptURL.search,scriptURL).href;
    script.onload=()=>{
      for(const row of rows){
        if(!row.unit)continue;
        const content=window.tutorialIndex?.[row.course.folder]?.[(row.chapter-1)*6+row.unit-1];
        if(content)row.body+=' '+clean(content);
      }
      delete window.tutorialIndex;
      script.remove();
      if(input.value)update();
    };
    script.onerror=()=>{loading=false;script.remove()};
    document.head.append(script);
  }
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
    input.placeholder='搜科目或考点，如「线代」「卷积」';
    document.getElementById('search-slot').append(search);
    categoriesBar.after(panel);
    categoriesBar.addEventListener('click',event=>{
      const button=event.target.closest('button');
      if(button){if(school)school.value='';choose(button.dataset.filter)}
    });
    // 老分享链接和浏览器前进、后退都能定位到被筛掉的课。
    function revealCourse(){
      const card=cards.find(c=>'#'+c.id===location.hash);
      if(!card || !card.hidden)return;
      input.value='';
      if(school)school.value='';
      choose('');
      card.scrollIntoView();
    }
    window.addEventListener('hashchange',revealCourse);
    window.addEventListener('pageshow',()=>{update();revealCourse()});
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
    if(!query){showCards();return}
    if(query.length>=2)loadTutorials();
    const matches=[];
    for(const row of rows){
      const {course,chapter,words,body}=row;
      if(excluded(course.folder))continue;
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
    showCards(folders);
    const links=matches.filter(m=>!catalog || m.row.chapter);
    status.textContent=!matches.length?(school?.value?'这个学院里没找到，选「全部学院」再试试。':selected?'这个分类里没找到，选「全部课程」再试试。':'没找到相关内容，试试「线代」「二极管」或「积分」'):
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
  function navigateResults(event){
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
  }
  search.addEventListener('keydown',navigateResults);
  if(catalog)panel.addEventListener('keydown',navigateResults);
  else window.addEventListener('pageshow',update);
  update();
})();

// 所有讲义（含旧版模电）都使用同一搜索入口。仅从路线进入时才加载导航。
if(!document.getElementById('catalog') && new URLSearchParams(location.search).has('sprint')){
  const css=document.createElement('link');
  css.rel='stylesheet';
  css.href='../shared/sprint-lesson.css?v=34';
  document.head.append(css);
  for(const name of ['sprint','sprint-data','sprint-lesson']){
    const script=document.createElement('script');
    script.async=false;
    script.src='../shared/'+name+'.js?v=99';
    document.body.append(script);
  }
}
