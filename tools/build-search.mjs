// 从课程目录和现有讲义提取关键词，离线版不依赖数据库或网络。
import {existsSync,readFileSync, writeFileSync} from 'node:fs';
const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
// 只解析课程数组，避免把首页逻辑中的 saved.folder: 等表达式也算成课程。
const catalog = read('catalog.js').split('const categories')[0];
const data = [];
const fullText = {};
const clean = s => s.replace(/<[^>]*>/g,'').replaceAll('&gt;','>').replaceAll('&lt;','<').replace(/&[a-z]+;/g,' ').replace(/\s+/g,' ').trim();

for (const [,folder,title,count,aliases] of catalog.matchAll(/folder:'([^']+)', title:'([^']+)', count:(\d+), aliases:'([^']*)'/g)) {
  const chapters = [];
  const path=folder+'/tutorial.js';
  const lessons=existsSync(new URL(path,root)) ? JSON.parse(read(path).replace(/^\s*window\.courseTutorial\s*=\s*/,'').replace(/;\s*$/,'')) : null;
  if(lessons)fullText[folder]=[];
  if(lessons && lessons.length!==Number(count)) throw Error(folder+' 自学讲义章数不正确');
  const links = [...read(folder+'/index.html').matchAll(/<a href="((?:index|chapter\d+)\.html)"[^>]*title="([^"]+)">(.+?)<\/a>/g)];
  if (links.length !== Number(count)) throw Error(folder+' 的章节数与目录不一致');
  for (const [,file,name,short] of links) {
    const number = chapters.length+1;
    const source = folder==='analog' ? read(folder+'/'+file) : read(folder+'/lessons/chapter'+number+'.js');
    const block = source.match(/const topics\s*=\s*\[([\s\S]*?)\r?\n\];/)?.[1] || '';
    const units = [];
    for (const [,unit,question,intro] of block.matchAll(/"?name"?\s*:\s*['"]([^'"]+)['"],\s*"?title"?\s*:\s*['"]([^'"]+)['"][\s\S]*?"?intro"?\s*:\s*['"]([^'"]+)['"]/g)) {
      units.push([clean(unit),clean(question+' '+intro)]);
    }
    if (units.length!==6) throw Error(folder+'/'+file+' 未能读取全部知识点');
    if (lessons) {
      const rows=lessons[number-1];
      if(rows.length!==units.length)throw Error(folder+'/'+file+' 自学讲义不完整');
      rows.forEach(([label,concept,question,steps,transfer,answer,extra={}],i)=>{
        if(label!==units[i][0] || !Array.isArray(steps) || steps.length<3 ||
           ![concept,question,...steps,transfer,answer].every(v=>typeof v==='string' && v.trim()))
          throw Error(folder+'/'+file+' 自学讲义不匹配：'+units[i][0]);
        const {choices=[],correct,review=[]}=extra;
        if((choices.length && (choices.length!==2 || new Set(choices).size!==2 ||
            !Number.isInteger(correct) || !choices[correct] || !answer.startsWith('应选「'+choices[correct]+'」。'))) ||
           review.length!==(i===5?2:0) || ![...review,...choices].every(s=>typeof s==='string' && s.trim()))
          throw Error(folder+'/'+file+' 易错题或变式答案不匹配：'+label);
        fullText[folder].push([concept,question,...steps,transfer,...choices,answer,...review].join(' '));
      });
    }
    chapters.push({file,name,short:clean(short).replace(/^\d+\s*/,''),units});
  }
  data.push({folder,title,aliases,chapters});
}
if (!data.length || data.length!==catalog.match(/folder:/g).length) throw Error('请检查课程名称、目录、章数和简称');
const json = JSON.stringify(data).replaceAll('{"file":','\n    {"file":').replaceAll('{"folder":','\n  {"folder":');
writeFileSync(new URL('shared/search-index.js',root),'// 自动生成，请运行 node tools/build-search.mjs 更新。\nconst studyIndex = '+json+';\n');
writeFileSync(new URL('shared/tutorial-index.js',root),'// 输入搜索词后再加载讲义全文。\nwindow.tutorialIndex = '+JSON.stringify(fullText).replaceAll('],"','],\n"')+';\n');
console.log(data.map(d=>d.title+' '+d.chapters.length+' 章').join('，'));
