// 读取站点自己的静态数据和路线生成器，校验新增课程时容易失配的目录、编号和用时。
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const root=new URL('../',import.meta.url);
const read=file=>readFileSync(new URL(file,root),'utf8');
const catalog=read('catalog.js').split('const catalog=')[0];
const {courses,categories,studyIndex,sprint,sprintTopics}=runInNewContext([
  catalog,read('shared/search-index.js'),read('shared/sprint-data.js'),read('shared/sprint.js'),
  '({courses,categories,studyIndex,sprint,sprintTopics})'
].join('\n'));
const ids=Array.from(courses,c=>c.folder).sort();
assert.deepEqual(Object.values(categories).flat().sort(),ids,'每门课应且仅应归入一个分类');
assert.deepEqual(Array.from(studyIndex,c=>c.folder).sort(),ids,'请更新课程搜索索引');
assert.deepEqual(Object.keys(sprintTopics).sort(),ids,'请为每门课配置复习路线');
let routes=0, tasks=0;
for(const course of studyIndex){
  const {folder,chapters}=course;
  const {quick,guides,labs,mixed,priority}=sprintTopics[folder];
  assert.equal(quick.length,5,folder);
  assert.equal(guides.length,4,folder);
  assert.equal(labs.length,2,folder);
  assert.equal(new Set([...quick.map(q=>q[0]),...guides,...labs]).size,11,folder);
  assert.equal(mixed.length,3,folder);
  assert.ok(mixed[priority-1],folder);
  const review=read(folder+(folder==='analog'?'/review.html':'/lessons/review.js'));
  for(const name of mixed)assert.ok(review.includes(name),folder+' 综合题名称不匹配 '+name);
  for(const time of Object.keys(sprint.times)){
    const plan=sprint.plan(course,time);
    const tag=folder+' '+time;
    assert.equal(plan.tasks.length,{30:7,120:11,300:18,day:chapters.length+7}[time],tag);
    assert.equal(new Set(plan.tasks.map(t=>t.id)).size,plan.tasks.length,tag);
    if(time!=='day')assert.equal(plan.total,Number(time),tag);
    for(const t of plan.tasks){
      const url=new URL(t.href,root);
      assert.ok(t.title && existsSync(url),tag+' '+t.href);
      assert.ok(t.unit>=1 && t.unit<=7,tag);
      assert.equal(url.hash,'#unit'+t.unit,tag);
      assert.equal(url.searchParams.get('mode'),t.kind==='闯关'?'challenge':'all',tag);
      if(t.kind==='速记')assert.ok(t.rule && t.trap,tag);
      tasks++;
    }
    routes++;
  }
}
console.log('校验通过，共 '+ids.length+' 门课、'+routes+' 条路线、'+tasks+' 个任务入口。');
