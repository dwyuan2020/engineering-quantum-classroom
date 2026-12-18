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
