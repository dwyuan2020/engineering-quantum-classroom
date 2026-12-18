const tabs=document.getElementById('tabs');
const labels=['课程首页','课程网页浏览','知识图谱','公式速查','学习资料','答题','学习情况','作业'];
let current=0;
function setTab(index){
 current=index;
 [...tabs.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
}
function resources(){
 const s=block('学习资料');
 const grid=el('div','','portal-grid');
 chapterDecks.forEach((indices,chapter)=>indices.forEach(index=>{
  grid.append(button(deckTitles[index],()=>{
   start(chapter,'embedded-chapter-ppt');
   document.getElementById('embedded-chapter-ppt').showSlide(index,1);
  }));
 }));
 s.append(grid,button('在线阅读教材',()=>{portal(2);jump('textbook-reader');}));
}
function choose(title,action){
 const s=block(title),grid=el('div','','portal-grid');
 course.forEach((c,i)=>grid.append(button('第 '+(i+1)+' 章　'+c[0],()=>action(i))));s.append(grid);
}
function start(i,target){
 if(!mayBrowse())return;
 if(target==='test'&&!canAnswer(i)){portal(5);return;}
 show(i);setTab(target==='test'?5:1);if(target)jump(target);else window.scrollTo(0,0);
}
function formulas(){
 const s=block('公式速查'),input=el('input'),list=el('div');
 input.type='search';input.placeholder='搜索公式、概念，例如：泡利矩阵';input.setAttribute('aria-label','搜索公式及概念');s.append(input,list);
 function update(){
  list.replaceChildren();const q=input.value.trim().toLowerCase();let n=0;
  foundationsData.forEach((cards,i)=>cards.forEach(([name,formula,body])=>{
   if(![name,formula,body,course[i][0]].join(' ').toLowerCase().includes(q))return;
   const row=el('article','','lesson');row.append(el('h3',name),el('p',formula,'formula'),el('p',body),button('查看第 '+(i+1)+' 章',()=>start(i,'foundations')));list.append(row);n++;
  }));
    if(q)lessonDetails.forEach((chapter,i)=>chapter.forEach(([name,body,formula,example],j)=>{
   if(![name,body,formula,example].join(' ').toLowerCase().includes(q))return;
   const row=el('article','','lesson');
   row.append(el('h3',name),el('p',formula,'formula'),button('查看课件讲解',()=>start(i,'lesson-'+j)));
   list.append(row);n++;
  }));
if(!n)list.append(el('p','未找到匹配的公式。可尝试搜索章节名或算符名称。'));
 }
 input.oninput=update;update();
}
function portal(index){
 if(index!==6&&courseHosted&&!courseUser){portal(6);return;}
 setTab(index);main.replaceChildren();
 [...nav.children].forEach(b=>b.setAttribute('aria-current','false'));
 if(index===0){
  const hero=block('量子力学');hero.classList.add('portal-hero');
  hero.append(el('p','从量子假设、波函数和算符出发，学习氢原子、量子隧穿与定态微扰。'));
  hero.append(el('p','主讲老师：袁定旺 · 湖南大学材料科学与工程学院'));
  const actions=el('div','','shortcuts');actions.append(button('开始学习',()=>start(0)),button('探索知识图谱',()=>portal(2)));hero.append(courseUser?.role==='student'?studentActions():actions);
  textbookIntro();radialCourse();
 }else if(index===1)choose('选择学习章节',i=>start(i));
 else if(index===2){show(-1);setTab(index);}
 else if(index===3)formulas();
 else if(index===4)resources();
 else if(index===5)answerMenu();
 else if(index===6)courseAccount();
 else if(index===7)homeworkPage();
 window.scrollTo(0,0);
}
labels.forEach((label,i)=>tabs.append(button(label,()=>portal(i))));
[...nav.children].forEach((b,j)=>{b.onclick=()=>j?start(j-1):portal(2)});
nav.append(button('课程总结',showCourseSummary));
if(courseHosted){
 courseRequest('session').then(({user})=>{updateCourseUser(user);portal(user?0:6);}).catch(()=>portal(6));
}else portal(0);
