async function homeworkPage(){
 const section=block('作业');
 if(!courseHosted){section.append(el('p','请通过课程服务器登录后使用作业功能。'));return;}
 const status=el('p');status.setAttribute('role','status');section.append(status);
 function field(form,label,tag='input'){
  const wrap=el('label',label),input=el(tag);input.required=true;
  wrap.append(input);form.append(wrap);return input;
 }
 function formFor(parent,label,action){
  const form=el('form','','course-account-form');
  const submit=el('button',label);submit.type='submit';
  parent.append(form);
  form.onsubmit=async event=>{
   event.preventDefault();submit.disabled=true;status.textContent='';
   try{await action();portal(7);}catch(error){status.textContent=error.message;}
   finally{submit.disabled=false;}
  };
  return {form,submit};
 }
 try{
  const data=await courseRequest('homework');
  const teacher=courseUser.role==='teacher';
  if(teacher){
   const {form,submit}=formFor(section,'发布作业',()=>courseRequest('homework/publish',{
    year:year.value,title:title.value,prompt:prompt.value,answer:answer.value
   }));
   const year=field(form,'课程年度','select');
   for(const value of data.years){const option=el('option',value);option.value=value;year.append(option);}
   if(data.active)year.value=data.active;
   const title=field(form,'作业标题');
   const prompt=field(form,'题目','textarea');
   const answer=field(form,'参考答案','textarea');
   form.append(submit);
  }
  for(const task of data.list.reverse()){
   const card=el('article','','lesson');section.append(card);
   card.append(el('h3',task.title),el('p',task.year+' 年度'),el('p',task.prompt,'homework-text'));
   if(!teacher){
    if(task.submission)card.append(el('p',task.submission.review?'得分 '+task.submission.review.score+' / 100 · '+task.submission.review.note:'已提交 · 等待批改'));
    const {form,submit}=formFor(card,task.submission?'重新提交':'提交照片',async()=>{
     if(photos.files.length>5||Array.from(photos.files).some(file=>file.size>2000000))throw Error('请选择最多 5 张照片，每张不超过 2 MB。');
     const images=await Promise.all(Array.from(photos.files,file=>new Promise((done,fail)=>{
      const reader=new FileReader();reader.onload=()=>done(reader.result);reader.onerror=fail;reader.readAsDataURL(file);
     })));
     await courseRequest('homework/submit/'+task.id,{photos:images});
    });
    const photos=field(form,'作业照片（JPG 或 PNG）');
    photos.type='file';photos.accept='image/jpeg,image/png';photos.multiple=true;
    form.append(submit);
    continue;
   }
   const solution=el('details');solution.append(el('summary','参考答案'),el('p',task.answer,'homework-text'));card.append(solution);
   for(const [id,item] of Object.entries(task.submissions)){
    const panel=el('details');panel.append(el('summary',item.name+' · '+id+' · '+(item.final?'已评分':'待批改')));
    item.photos.forEach((_,i)=>{
     const img=el('img');img.src='api/homework/photo/'+task.id+'/'+id+'/'+i;img.alt='作业照片 '+(i+1);img.loading='lazy';img.style.maxWidth='100%';panel.append(img);
    });
    const feedback=el('p',item.suggestion?.note||'');
    const recognized=el('p',item.suggestion?.text||'','homework-text');
    const auto=button('识别照片并比对答案',async()=>{
     auto.disabled=true;
     try{
      const result=await courseRequest('homework/auto/'+task.id,{id});
      feedback.textContent=result.note;recognized.textContent=result.text;
      if(result.score!==null)score.value=result.score;
     }catch(error){feedback.textContent=error.message;}
     finally{auto.disabled=false;}
    });
    panel.append(auto,feedback,recognized);
    const {form,submit}=formFor(panel,'发布评分',()=>courseRequest('homework/review/'+task.id,{id,score:score.valueAsNumber,note:note.value}));
    const score=field(form,'分数（0–100）');
    score.type='number';score.min=0;score.max=100;score.step='any';score.value=item.final?.score??item.suggestion?.score??'';
    const note=field(form,'评语','textarea');note.required=false;note.value=item.final?.note||'';
    form.append(submit);card.append(panel);
   }
  }
 }catch(error){status.textContent=error.message;}
}
