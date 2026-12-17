function courseTree(chapterIndex){
 const isOverview=chapterIndex===undefined;
 const index=isOverview?0:chapterIndex;
 const title=isOverview?'课程内容总览':course[index][0]+' · 内容导图';
 const s=block(title),items=isOverview?course.map((c,i)=>[c[0],sections[i].length+' 个小节']):sections[index].map(c=>[c[0],c[1]]);
 const container=el('div','','course-tree'),root=el('div',isOverview?'量子力学':course[index][0],'tree-root');
 const spread=Math.ceil(items.length/2);
 const cols=['left','right'].map(side=>el('div','','tree-side '+side));
 items.forEach(([label,summary],i)=>{
  const branch=el('div','','tree-branch');
  const btn=button(label,()=>isOverview?start(i):jump('lesson-'+i));
  const tone=['#9d315c','#176b88','#72518b','#367550','#945622','#364d85'][i];
  branch.style.setProperty('--branch-color',tone);
  branch.append(btn,el('span',summary,'tree-summary'));
  cols[i<spread?0:1].append(branch);
 });
 container.append(cols[0],root,cols[1]);s.append(container);return s;
}
function exerciseAppendix(withIndex=true){
 const s=block('附录 · 学习指导书习题');s.id='book-exercises';
 const file='量子力学学习指导书_习题无答案.docx';
 const a=el('a','下载指导书习题（Word）');a.href='materials/'+encodeURIComponent(file);a.download=file;
 s.append(el('p','共 140 道原书习题，按六章编排。下载版保留题干中的公式和图。'),a);
 if(!withIndex){s.append(button('查看分章题目索引',()=>portal(6)));return;}
 s.append(el('p','第六章沿用书中的原题号。'));
 bookExercises.forEach((chapter,i)=>{
  const group=el('details','','book-chapter');
  group.append(el('summary','第 '+(i+1)+' 章　'+course[i][0]+' · '+chapter.length+' 题'));
  const list=el('ul');
  chapter.forEach(([number,stem])=>{
   const short=stem.replace(/^[1-6][.．]\s*\d+\s*[.．，、,：:]?\s*/,'').trim();
   list.append(el('li',number+'　'+short));
  });
  group.append(list);s.append(group);
 });
}