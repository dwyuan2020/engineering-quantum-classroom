import {randomUUID} from 'node:crypto';
import {writeFileSync,readFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
const run=promisify(execFile);
const normalize=s=>s.normalize('NFKC').replace(/\s+/g,'').replace(/[−–]/g,'-');
export function homeworkApi({state,save,only,fail,reply,dataDir}){
 return async (req,res,url,user,body)=>{
  const routes=url.pathname.split('/');
  const action=routes[3]||'';
  const teacher=user?.role==='teacher';
  if(!teacher)only(user,'student');
  const records=state().homework||{};
  if(req.method==='GET'&&!action){
   const list=Object.values(records).filter(a=>teacher||a.year===user.year).map(a=>{
    if(teacher)return a;
    const {answer,submissions,...visible}=a;
    const own=submissions[user.id];
    return {...visible,submission:own?{at:own.at,review:own.final}:null};
   });
   return reply(res,200,{list,years:Object.keys(state().classes),active:state().active});
  }
  const task=records[routes[4]];
  const folder=resolve(dataDir,'homework-photos');
  if(req.method==='GET'&&action==='photo'){
   const item=task?.submissions[routes[5]];
   if(!item||(!teacher&&(task.year!==user.year||routes[5]!==user.id)))fail(404,'找不到照片。');
   const photo=item.photos[Number(routes[6])];
   if(!photo)fail(404,'找不到照片。');
   const bytes=readFileSync(resolve(folder,photo.name));
   res.writeHead(200,{'Content-Type':photo.type,'Cache-Control':'private, no-store'});
   return res.end(bytes);
  }
  if(req.method!=='POST'||req.headers['sec-fetch-site']==='cross-site')fail(403,'请在课程网站内操作。');
  const data=await body(req,action==='submit'?14000000:20000);
  if(action==='publish'){
   only(user,'teacher');
   const {year,title,prompt,answer}=data;
   if(!state().classes[year]||[title,prompt,answer].some(x=>typeof x!=='string'||!x.trim())||title.length>150||prompt.length>6000||answer.length>6000)fail(400,'请填写年度、标题、题目和参考答案。');
   const id=randomUUID();
   save({...state(),homework:{...state().homework,[id]:{id,year,title,prompt,answer,submissions:{}}}});
   return reply(res,200,{id});
  }
  if(!task||(!teacher&&task.year!==user.year))fail(404,'找不到作业。');
  if(action==='submit'){
   only(user,'student');
   if(!Array.isArray(data.photos)||!data.photos.length||data.photos.length>5)fail(400,'请选择 1 至 5 张作业照片。');
   const photos=data.photos.map(value=>{
    const match=typeof value==='string'&&value.match(/^data:(image\/(jpeg|png));base64,([A-Za-z0-9+/=]+)$/);
    if(!match)fail(400,'照片必须为 JPG 或 PNG。');
    const bytes=Buffer.from(match[3],'base64');
    const valid=match[2]==='jpeg'?bytes.subarray(0,3).equals(Buffer.from([255,216,255])):bytes.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'));
    if(!valid||bytes.length>2000000)fail(400,'每张照片大小上限为 2 MB。');
    return {name:randomUUID()+'.'+match[2],type:match[1],bytes};
   });
   mkdirSync(folder,{recursive:true});
   for(const p of photos)writeFileSync(resolve(folder,p.name),p.bytes);
   const next=structuredClone(state());
   next.homework[task.id].submissions[user.id]={name:user.name,at:new Date().toISOString(),photos:photos.map(({name,type})=>({name,type}))};
   save(next);
   return reply(res,200,{ok:true});
  }
  only(user,'teacher');
  const submission=task.submissions[data.id];
  if(!submission)fail(404,'找不到提交记录。');
  let result;
  if(action==='auto'){
   const lines=[];
   for(const photo of submission.photos){
    try{
     const {stdout}=await run('powershell.exe',['-NoProfile','-ExecutionPolicy','Bypass','-File',new URL('./grade-photo.ps1',import.meta.url).pathname.replace(/^\/([A-Za-z]:)/,'$1').split('/').map(decodeURIComponent).join('/'),resolve(folder,photo.name)],{timeout:25000,windowsHide:true});
     lines.push(stdout);
    }catch{fail(503,'本机无法识别这张照片，请查看原图并人工评分。');}
   }
   const text=lines.join('\n').trim();
   const exact=normalize(text)===normalize(task.answer);
   result={text,score:exact?100:null,note:exact?'识别内容与参考答案一致。':'识别内容与参考答案有差异，请查看原图并复核公式和推导。'};
  }else if(action==='review'){
   if(!Number.isFinite(data.score)||data.score<0||data.score>100||typeof data.note!=='string'||data.note.length>2000)fail(400,'请填写 0–100 分和评语。');
   result={score:data.score,note:data.note};
  }else fail(404,'找不到此功能。');
  if(state().homework[task.id].submissions[data.id].at!==submission.at)fail(409,'学生已重新提交，请刷新后处理。');
  const next=structuredClone(state());
  next.homework[task.id].submissions[data.id][action==='auto'?'suggestion':'final']=result;
  save(next);
  return reply(res,200,result);
 };
}
