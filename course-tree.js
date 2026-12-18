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
function renderGuideQuestion(record, chapter) {
 const article=el('article','','book-question');
 article.setAttribute('aria-label','原题 '+record.number);
 for(const markup of record.paragraphs){
  const line=el('p');
  line.innerHTML=markup;
  if(Array.from(line.childNodes).some(node=>node.nodeType===3&&node.textContent.trim())){
   line.classList.add('book-question-inline');
  }
  article.append(line);
 }
 appendSlideLink(article,chapter,guideSlidePages[chapter][Number(record.number.split(".")[1])-1]);
 const [kind,answer]=guideAnswers[record.number];
 const panel=el('details','','worked-example');
 panel.append(el('summary',kind==='答案'?'查看最终答案':'查看参考解答'),el('p',answer));
 article.append(panel);
 return article;
}

function chapterGuideExercises(index){
 const s=block('学习指导书习题');s.id='guide-exercises';
 s.append(el('p','概念、概率与证明题提供参考解答，计算题提供最终答案。'));
 const list=el('div','','book-question-list');
 for(const record of bookExercises[index])list.append(renderGuideQuestion(record,index));
 s.append(list);
}