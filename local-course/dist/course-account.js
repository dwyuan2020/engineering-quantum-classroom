const courseHosted=location.protocol==='http:'||location.protocol==='https:';
let courseUser=null;

async function courseRequest(path,data){
 const response=await fetch('api/'+path,data===undefined?{}:{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)
 });
 const result=await response.json();
 if(!response.ok)throw Error(result.error);
 return result;
}

function updateCourseUser(user){
 courseUser=user;
 if(courseHosted){
  scores={};
  if(user?.role==='student'){
   for(const [chapter,entry] of Object.entries(user.progress))if(entry.attempts)scores[chapter]=entry.bestScore;
  }
  progress();
 }
}

function mayBrowse(){
 if(!courseHosted||courseUser)return true;
 if(typeof portal==='function')portal(6);
 return false;
}

async function recordChapter(chapter,answers,complete=false){
 if(courseUser?.role!=='student')return null;
 const user=courseUser;
 const result=await courseRequest('progress',{chapter,answers,complete});
 if(courseUser===user){
  const prior=user.progress[chapter];
  if(!prior||result.entry.lastActivity>=prior.lastActivity)user.progress[chapter]=result.entry;
  if(user.progress[chapter].attempts)scores[chapter]=user.progress[chapter].bestScore;
  progress();
 }
 return result.entry;
}

function progressTable(students,year,onSave){
 const wrap=el('div','','course-progress-table');
 const table=el('table');
 const header=el('tr');
 for(const label of ['姓名','学号','综合成绩',...course.map((_,i)=>'第 '+(i+1)+' 章'),'完成情况','最近活动']){
  const cell=el('th',label);
  cell.scope='col';header.append(cell);
 }
 const head=el('thead');head.append(header);table.append(head);
 const tbody=el('tbody');
 for(const student of students){
  const {name,id,progress:entries}=student;
  const current=Object.values(entries);
  const done=current.filter(entry=>entry.attempts).length;
  const row=el('tr');row.append(el('th',name),el('td',id));
  const finished=current.filter(completed).length;
  const auto=Math.round((20*finished+8*current.reduce((sum,item)=>sum+(item.bestScore||0),0))/6);
  const grade=el('td',String(student.grade??auto)+' 分');
  if(onSave)grade.append(button('评分',()=>gradeStudent(student,year,auto,onSave)));
  row.append(grade);
  course.forEach((_,i)=>{
   const entry=entries[i];
   row.append(el('td',entry?.attempts?'最高 '+entry.bestScore+'/10 · '+entry.attempts+' 次':completed(entry)?'已读完':entry?'浏览中':'未浏览'));
  });
  const activity=current.map(entry=>entry.lastActivity).filter(Boolean).sort().at(-1);
  row.append(el('td','读完 '+finished+'/6 · 测验 '+done+'/6'),
    el('td',activity?new Date(activity).toLocaleString('zh-CN'):'—'));
  tbody.append(row);
 }
 table.append(tbody);wrap.append(table);
 return wrap;
}

async function renderRoster(section){
 const year=el('input');
 year.type='text';year.inputMode='numeric';year.pattern='(19|20)[0-9]{2}';
 year.maxLength=4;year.required=true;year.id='roster-year';
 const yearLabel=el('label','课程年度');yearLabel.htmlFor=year.id;
 const list=el('textarea');
 list.id='roster-list';list.rows=8;
 list.placeholder='每行一位，例如：张三 202014010108';
 const listLabel=el('label','学生名单（每行姓名和 12 位学号，最多 50 人）');listLabel.htmlFor=list.id;
 const activate=el('input');activate.type='checkbox';activate.id='roster-active';
 const activeLabel=el('label','保存后开放该年度登录');activeLabel.htmlFor=activate.id;
 const years=el('select');
 years.setAttribute('aria-label','打开已保存年度');
 const form=el('form','','course-account-form');
 const status=el('p');status.setAttribute('role','status');
 const results=el('div');
 const submit=el('button','保存名单');submit.type='submit';
 const refresh=button('刷新统计',()=>load(year.value.trim(),false));
 form.append(yearLabel,year,years,listLabel,list,el('div'),submit,refresh,status);
 form.children[5].append(activate,activeLabel);
 section.append(form,results);
 function display(data,replaceList){
  year.value=data.year||new Date().getFullYear();
  years.replaceChildren(el('option','选择已保存年度'));
  years.firstChild.value='';
  for(const value of data.years){const option=el('option',value);option.value=value;years.append(option);}
  years.value=data.years.includes(String(year.value))?year.value:'';
  if(replaceList){
   activate.checked=data.active===data.year;
   list.value=data.students.map(row=>row.name+' '+row.id).join('\n');
  }
  results.replaceChildren(el('p','当前开放年度 '+(data.active||'尚未开放')+' · 本年度 '+data.students.length+'/50 人'),
   progressTable(data.students,data.year,updated=>display(updated,false)),el('p',gradingRule));
 }
 async function load(value,replaceList){
  try{display(await courseRequest('roster'+(value?'?year='+encodeURIComponent(value):'')),replaceList);status.textContent='';}
  catch(error){status.textContent=error.message;}
 }
 years.onchange=()=>{if(years.value)load(years.value,true);};
 form.onsubmit=async event=>{
  event.preventDefault();
  const students=[];
  for(const line of list.value.trim().split(/\r?\n/).filter(line=>line.trim())){
   const match=line.trim().match(/^(.+?)[\s,，、]+(\d{12})$/);
   if(!match){status.textContent='每行须填写姓名和 12 位学号。';return;}
   students.push({name:match[1],id:match[2]});
  }
  submit.disabled=true;
  try{
   display(await courseRequest('roster',{year:year.value,students,activate:activate.checked}),true);
   status.textContent='名单已保存。';
  }catch(error){status.textContent=error.message;}
  finally{submit.disabled=false;}
 };
 await load(null,true);
}

function courseAccount(){
 const section=block(courseUser?.role==='teacher'?'学生学习统计':'学习完成情况');
 if(!courseHosted){
  section.append(el('p','当前为本地文件预览。请通过课程服务器登录并记录学习进度。'));return;
 }
 if(courseUser){
  const user=courseUser;
  section.append(el('p',user.role==='teacher'?user.name+' · 教师':user.name+' · '+user.year+' 年度 · '+user.id));
  const status=el('p');status.setAttribute('role','status');
  section.append(button('退出登录',async()=>{
   try{await courseRequest('logout',{});updateCourseUser(null);portal(6);}
   catch(error){status.textContent=error.message;}
  }),status);
  if(user.role==='teacher')renderRoster(section);
  else section.append(studentActions(),progressTable([user]),el('p',gradingRule),el('p',user.note?'教师评语　'+user.note:''));
  return;
 }
 const form=el('form','','course-account-form');
 const role=el('select');
 for(const [value,label] of [['student','学生登录'],['teacher','教师登录'],['register','教师注册']]){
  const option=el('option',label);option.value=value;role.append(option);
 }
 role.setAttribute('aria-label','登录类型');
 const name=el('input');name.id='course-name';name.required=true;name.maxLength=50;
 const nameLabel=el('label','姓名');nameLabel.htmlFor=name.id;
 const field=el('input');field.id='course-credential';field.required=true;
 const fieldLabel=el('label');fieldLabel.htmlFor=field.id;
 const submit=el('button','登录');submit.type='submit';
 const status=el('p');status.setAttribute('role','status');
 role.onchange=()=>{
  const student=role.value==='student';
  field.value='';
  field.type=student?'text':'password';
  field.inputMode=student?'numeric':'text';
  field.pattern=student?'[0-9]{12}':'.{8,128}';
  field.maxLength=student?12:128;
  field.autocomplete=student?'username':role.value==='register'?'new-password':'current-password';
  fieldLabel.textContent=student?'学号（12 位）':'密码';
  submit.textContent=role.value==='register'?'注册教师':'登录';
 };
 role.onchange();
 form.append(role,nameLabel,name,fieldLabel,field,submit,status);
 form.onsubmit=async event=>{
  event.preventDefault();
  submit.disabled=true;
  try{
   const student=role.value==='student';
   const {user}=await courseRequest(role.value==='register'?'register':'login',{
    role:student?'student':'teacher',name:name.value,...(student?{id:field.value}:{password:field.value})
   });
   updateCourseUser(user);portal(student?0:6);
  }catch(error){status.textContent=error.message;}
  finally{submit.disabled=false;}
 };
 section.append(form);
}

const gradingRule='浏览完成占 20 分，六章测验各取最高分，折算为 80 分。未提交的章节计零分，教师评分优先。';
function completed(entry){
 return Boolean(entry?.completedAt || entry?.attempts);
}
function canAnswer(i){
 return courseUser?.role!=='student'||completed(courseUser.progress[i]);
}
function studentActions(){
 const actions=el('div','','shortcuts');
 actions.append(button('课程网页浏览',()=>portal(1)),button('答题',()=>portal(5)));
 return actions;
}
function answerMenu(){
 const section=block('在线答题');
 if(courseUser?.role==='student')section.append(el('p','每章浏览到末尾，点击「完成本章浏览」后即可答题。'));
 course.forEach(([name],i)=>{
  const row=el('div','','answer-row');
  const entry=courseUser?.progress?.[i];
  row.append(el('strong','第 '+(i+1)+' 章　'+name));
  if(canAnswer(i)){
   row.append(el('span',entry?.attempts?'最高 '+entry.bestScore+' / 10':'可答题'),
    button(entry?.attempts?'重新答题':'开始答题',()=>start(i,'test')));
  }else{
   row.append(el('span',entry?'浏览中 · 待解锁':'未浏览 · 待解锁'),button('去浏览',()=>start(i)));
  }
  section.append(row);
 });
}
function readingEnd(i){
 const section=block('本章浏览确认');
 const status=el('p','确认已读完本章后，即可参加本章的 10 道随堂测验。');
 status.setAttribute('role','status');
 const finish=button('完成本章浏览',async()=>{
  finish.disabled=true;
  try{
   await recordChapter(i,undefined,true);
   if(!section.isConnected)return;
   section.replaceChildren(el('h2','已完成本章浏览'),button('开始答题',()=>jump('test')),button('返回答题目录',()=>portal(5)));
   quiz(i);
  }catch(error){status.textContent=error.message;finish.disabled=false;}
 });
 finish.id='finish-reading';
 finish.disabled=true;
 section.append(status,finish);
}
function gradeStudent(student,year,auto,onSave){
 const dialog=el('dialog','','grade-dialog');
 const form=el('form','','course-account-form');
 const grade=el('input');
 grade.type='number';grade.min=0;grade.max=100;grade.step=0.1;
 grade.value=student.grade??'';
 grade.placeholder='留空恢复系统分';
 const note=el('textarea');note.rows=3;note.maxLength=500;note.value=student.note||'';
 const gradeLabel=el('label','教师评分（0–100）');gradeLabel.append(grade);
 const noteLabel=el('label','评语');noteLabel.append(note);
 const submit=el('button','保存评分');submit.type='submit';
 const error=el('p');
 form.append(el('h2',student.name+' · 系统分 '+auto),gradeLabel,noteLabel,submit,button('取消',()=>dialog.close()),error);
 form.onsubmit=async event=>{
  event.preventDefault();submit.disabled=true;
  try{
   const result=await courseRequest('grade',{year,id:student.id,grade:grade.value===''?null:grade.valueAsNumber,note:note.value});
   onSave(result);dialog.close();
  }catch(e){error.textContent=e.message;submit.disabled=false;}
 };
 dialog.append(form);document.body.append(dialog);
 dialog.onclose=()=>dialog.remove();dialog.showModal();
}
