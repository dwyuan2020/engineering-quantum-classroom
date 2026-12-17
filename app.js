const colors=['#116C84','#16745E','#724D8C','#A34D26','#224E98','#8A3C66'];
function pie(parent,items,navigate){
 const panel=el('div','','piepanel');
 const canvas=document.createElementNS('http://www.w3.org/2000/svg','svg');
 canvas.setAttribute('viewBox','0 0 240 240');canvas.setAttribute('aria-hidden','true');
 let angle=-Math.PI/2;
 const total=items.reduce((n,row)=>n+row[1],0);
 const point=a=>[120+108*Math.cos(a),120+108*Math.sin(a)];
 const legend=el('div','','pielegend');
 items.forEach(([name,weight],i)=>{
  const next=angle+2*Math.PI*weight/total;
  const [x1,y1]=point(angle),[x2,y2]=point(next);
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d','M120 120 L'+x1+' '+y1+' A108 108 0 '+(next-angle>Math.PI?1:0)+' 1 '+x2+' '+y2+' Z');
  path.setAttribute('fill',colors[i%colors.length]);path.setAttribute('stroke','#fff');path.setAttribute('stroke-width','3');
  path.addEventListener('click',()=>navigate(i));canvas.append(path);
  const key=button(name,()=>navigate(i));key.style.setProperty('--slice',colors[i%colors.length]);legend.append(key);
  angle=next;
 });
 panel.append(canvas,legend);parent.append(panel);
}
function foundations(i){
 const s=block('关键公式与求解推导');s.id='foundations';
 for(const [title,formula,body] of foundationsData[i]){
  const card=el('article','','lesson');
  card.append(el('h3',title),el('p',formula,'formula'),el('p',body));s.append(card);
 }
}

const main=document.getElementById('content');
const nav=document.getElementById('navigation');
let selected=-1;
let scores={};
try{scores=JSON.parse(localStorage.getItem('qm-best-v2')||'{}')||{}}catch{}
function el(tag,value='',className=''){
 const node=document.createElement(tag);node.textContent=value;node.className=className;return node;
}
function button(label,action){const b=el('button',label);b.type='button';b.onclick=action;return b;}
function block(title){const s=el('section');s.append(el('h2',title));main.append(s);return s;}
function progress(){
 const count=Object.keys(scores).length;
 document.getElementById('progress').value=count;
 document.getElementById('count').textContent=count+' / 6 章已完成测试';
}
const chapterLinks=[
 [0,'物质波与量子化假设引出',1],[1,'状态与测量建立',2],[2,'角动量算符用于',3],
 [1,'定态方程求解用于',4],[2,'本征态与矩阵元用于',5],[4,'精确解作为未扰动体系进入',5]
];
const relations=[
 ['辐射量子与光谱量子化','由能级解释谱线','推广量子化条件'],
 ['物质波与波函数','引入概率解释','用方程演化','以连续性守恒'],
 ['算符与测量','用对易性判断相容性','计算统计量','选基底后矩阵化'],
 ['从单电子自旋到多电子态','进行角动量耦合','施加交换约束','用于解释磁有序'],
 ['用典型势场建立可解模型','平衡附近作二次近似','用算符重写谐振子','匹配边界求透射','中心势中分离变量'],
 ['从已知本征态出发','计算对角元','考虑态混合','处理简并子空间']
];
function edge(from,relation,to){
 const line=el('div','','edge');line.append(from,el('span',relation,'relation'),to);return line;
}
function jump(id){document.getElementById(id)?.scrollIntoView({block:'start',behavior:'smooth'});}
function overview(){ radialCourse(); knowledgeAtlas();
 const intro=block('全书知识图谱');
 intro.append(el('p','点击任一章节进入小节、工程应用和随堂测试。连线上的文字说明概念之间的依赖关系。'));
 intro.append(el('p','扇区面积按各章小节数量绘制。')); pie(intro,course.map((c,i)=>[c[0]+' · '+sections[i].length+' 节',sections[i].length]),show); for(const [a,verb,b] of chapterLinks)intro.append(edge(button(course[a][0],()=>show(a)),verb,button(course[b][0],()=>show(b))));
 const source=block('课程依据');
 source.append(el('p','《量子力学学习指导书》（2023）第 1–6 章、《量子力学讲义-v8-28》、各章 PPT 和上级目录中的分章作业。小节按指导书的学习要点归并，第五章沿用课件 5.1–5.5 编号。'));
}
function chapter(i){ radialCourse(i);
 const c=course[i], sub=sections[i];
 const intro=block('第 '+(i+1)+' 章　'+c[0]);intro.append(el('p',c[1]));
 if(scores[i]!==undefined)intro.append(el('p','本章最高分 '+scores[i]+' / 10','label'));
 const shortcuts=el('div','','shortcuts');
 for(const [label,id] of [['分章图谱','map'],['按小节学习','lessons'],['基本概念','core-questions'],['关键公式与专题图谱','textbook-equations'],['章末例题','worked-problems'],['工程应用','applications'],['随堂测试','test']])shortcuts.append(button(label,()=>jump(id)));
 intro.append(shortcuts);
 const map=block('本章知识图谱');map.id='map';map.append(el('p','各扇区代表一个小节，等分显示。'));pie(map,sub.map(row=>[row[0],1]),j=>jump('lesson-'+j));
 sub.forEach((row,j)=>map.append(edge(el('strong',j===0?c[0]:sub[j-1][0]),relations[i][j],button(row[0],()=>jump('lesson-'+j)))));
 const lesson=block('按小节学习');lesson.id='lessons';
 sub.forEach(([title,desc,formula],j)=>{
  const item=el('article','','lesson');item.id='lesson-'+j;
  item.append(el('h3',/^[0-9]/.test(title)?title:(i+1)+'.'+(j+1)+'　'+title),el('p',desc),el('p',formula,'formula'));expandLesson(item,i,j);if(i===4&&j===4)slaterScreeningGuide(item);lesson.append(item);
 });
 textbookEquations(i);foundations(i);const materials=block('课程资料');
 const files=el('div','','files');
 for(const f of c.slice(9)){
  const a=el('a',f);a.href='./'+encodeURIComponent(f);a.download=f;courseDownload(a,f);files.append(a);
 }materials.append(files);
 chapterCoreQuestions(i);chapterWorkedExamples(i);quiz(i);chapterMaterialsCases(i);exerciseAppendix(false);
}
function quiz(i){
 const s=block('随堂测试 · 10 道单选题');s.id='test';
 s.append(el('p','答完后提交，查看得分和每题的正确答案。'));
 const form=el('form');
 const answers=[];
 const feedback=[];
 questions[i].forEach(([prompt,...choices],q)=>{
  const field=el('fieldset');field.append(el('legend',(q+1)+'. '+prompt));
  const shift=(q*7+i*5+1)%3;
  for(let j=0;j<3;j++){
   const k=(j+shift)%3,label=el('label'),input=el('input');
   input.type='radio';input.name='q'+q;input.value=k;input.required=true;
   label.append(input,document.createTextNode(choices[k]));field.append(label);
  }
  const note=el('p','','feedback');note.hidden=true;field.append(note);feedback.push(note);
  form.append(field);answers.push(choices[0]);
 });
 const result=el('p','','result');result.setAttribute('role','status');
 const submit=el('button','提交并查看答案');submit.type='submit';
 const reset=button('重新作答',()=>{form.reset();feedback.forEach(x=>x.hidden=true);result.textContent='';});
 form.onsubmit=e=>{
  e.preventDefault();const values=new FormData(form);let score=0;
  feedback.forEach((node,q)=>{
   const good=values.get('q'+q)==='0';score+=Number(good);node.hidden=false;
   node.dataset.ok=String(good);node.textContent=good?'正确。':'正确答案：'+answers[q];
  });
  scores[i]=Math.max(scores[i]||0,score);try{localStorage.setItem('qm-best-v2',JSON.stringify(scores))}catch{}
  result.textContent='本次得分 '+score+' / 10。本章最高分 '+scores[i]+' / 10。';progress();
  const scoreLine=main.querySelector('.label');
  if(scoreLine)scoreLine.textContent='本章最高分 '+scores[i]+' / 10';
  result.scrollIntoView({block:'nearest'});
 };
 const actions=el('div','','shortcuts');actions.append(submit,reset);form.append(actions,result);s.append(form);
}
function show(i){
 selected=i;main.replaceChildren();
 if(i<0)overview();else chapter(i);
 [...nav.children].forEach((b,j)=>b.setAttribute('aria-current',String(j===selected+1)));
}
nav.append(button('全书知识导图与图谱',()=>show(-1)));
course.forEach((c,i)=>nav.append(button('第 '+(i+1)+' 章　'+c[0],()=>show(i))));
progress();show(-1);