import {homeworkApi} from './homework.mjs';
import {createServer} from 'node:http';
import {randomBytes, scryptSync, timingSafeEqual} from 'node:crypto';
import {createReadStream, readFileSync, writeFileSync, renameSync, statSync, mkdirSync} from 'node:fs';
import {resolve, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runInNewContext} from 'node:vm';

const root = fileURLToPath(new URL('./dist/', import.meta.url));
const dataDir = resolve(process.env.QM_DATA_DIR || fileURLToPath(new URL('./.course-data/', import.meta.url)));
mkdirSync(dataDir,{recursive:true});
const dbPath = resolve(dataDir,'records.json');
let state;
try { state = JSON.parse(readFileSync(dbPath,'utf8')); }
catch(error) {
 if(error.code !== 'ENOENT') throw error;
 state = {teacher:null,classes:{},active:null};
}
const keys = runInNewContext(readFileSync(resolve(root,'course.js'),'utf8')+';questions.map(c=>c.map(q=>q[1]))');
const teacherName = '袁定旺';
const sessions = new Map();
const limits = new Map();
const life = 8*60*60*1000;
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.ico':'image/x-icon','.woff2':'font/woff2'};
function save(next) {
 const pending = dbPath+'.tmp';
 writeFileSync(pending,JSON.stringify(next),{mode:0o600});
 renameSync(pending,dbPath);
 state=next;
}
function secret(password,salt=randomBytes(16).toString('hex')) {
 return {salt,hash:scryptSync(password,salt,64).toString('hex')};
}
function matches(password, credential) {
 return timingSafeEqual(Buffer.from(secret(password,credential.salt).hash,'hex'),Buffer.from(credential.hash,'hex'));
}
const setup = process.argv.includes('--register-teacher');
if(setup) {
 if(state.teacher) throw Error('教师账号已注册');
 const password=readFileSync(0,'utf8').trimEnd();
 if(password.length<8 || password.length>128) throw Error('请输入 8–128 位密码');
 save({...state,teacher:secret(password)});
 console.log('教师账号已注册。');
 process.exit(0);
}
const secure = process.env.QM_SECURE_COOKIE === '1';
function reply(res,status,obj) {
 res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
 res.end(JSON.stringify(obj));
}
function fail(status,message) { throw Object.assign(new Error(message),{status}); }
function login(res,session) {
 const now=Date.now();
 for(const [id,current] of sessions) if(current.expires<now) sessions.delete(id);
 const token=randomBytes(32).toString('hex');
 sessions.set(token,{...session,expires:now+life});
 cookie(res,token,life/1000);
}
function cookie(res,value,maxAge) {
 res.setHeader('Set-Cookie','qm_session='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+maxAge+(secure?'; Secure':''));
}
function credentials(req) {
 const token=req.headers.cookie?.match(/(?:^|; )qm_session=([a-f0-9]{64})(?:;|$)/)?.[1];
 const session=sessions.get(token);
 if(!session || session.expires<Date.now()) return [token,null];
 if(session.role==='student' && (session.year!==state.active||state.classes[session.year]?.students[session.id]?.name!==session.name)) return [token,null];
 return [token,session];
}
async function body(req,limit=20000) {
 if(!req.headers['content-type']?.startsWith('application/json')) fail(415,'请提交 JSON 数据。');
 let raw='';
 for await(const chunk of req){
  raw+=chunk;
  if(raw.length>limit) fail(413,'提交内容太长。');
 }
 try {const result=JSON.parse(raw); if(!result || Array.isArray(result) || typeof result!=='object')throw Error();return result;}
 catch {fail(400,'提交格式有误。');}
}
function only(session,role) {if(session?.role!==role) fail(403,'请使用相应账号登录。');}
function profile(session) {
 if(!session)return null;
 const {role,name,year,id}=session;
 return role==='teacher'?{role,name}:{role,name,year,id,...state.classes[year].students[id]};
}
function exportYear(year) {
 return {active:state.active,years:Object.keys(state.classes).sort().reverse(),year,students:Object.entries(state.classes[year]?.students||{}).map(([id,student])=>({id,...student}))};
}
const homework=homeworkApi({state:()=>state,save,only,fail,reply,dataDir});
async function api(req,res,url) {
 const [token,session]=credentials(req);
 const path=url.pathname;
 if(path==='/api/homework'||path.startsWith('/api/homework/'))return homework(req,res,url,session,body);
 if(req.method==='GET' && path==='/api/session') return reply(res,200,{user:profile(session)});
 if(req.method==='GET' && path==='/api/roster'){
  only(session,'teacher');
  return reply(res,200,exportYear(url.searchParams.get('year')||state.active));
 }
 if(req.method!=='POST')fail(404,'找不到此功能。');
 if(req.headers['sec-fetch-site']==='cross-site')fail(403,'请在课程网站内操作。');
 const data=await body(req);
 if(path==='/api/logout'){
  sessions.delete(token);cookie(res,'',0);return reply(res,200,{user:null});
 }
 if(path==='/api/login' || path==='/api/register'){
  const now=Date.now();
  const name=String(data.name||'').trim();
  if(!name || name.length>50)fail(400,'请输入有效姓名。');
  const address=JSON.stringify([req.socket.remoteAddress,data.role==='teacher'||path==='/api/register'?teacherName:String(data.id||'').slice(0,12)]);
  for(const [key,value] of limits) if(value.end<now)limits.delete(key);
  const limit=limits.get(address)||{count:0,end:now+60000};
  if(limit.count>=15)fail(429,'尝试次数过多，请一分钟后重试。');
  limit.count++;limits.set(address,limit);
  if(data.role==='teacher' || path==='/api/register'){
   const password=data.password;
   if(name!==teacherName || typeof password!=='string' || password.length>128) fail(401,'教师姓名或密码有误。');
   if(path==='/api/register'){
    const initial=process.env.QM_SETUP_PASSWORD;
    if(state.teacher || !initial || initial.length<8 || password!==initial) fail(403,'教师注册未开启或账号已注册。');
    save({...state,teacher:secret(password)});
   }
   if(!state.teacher || !matches(password,state.teacher))fail(401,'教师姓名或密码有误。');
   const user={role:'teacher',name};
   limits.delete(address);login(res,user);return reply(res,200,{user});
  }
  const id=String(data.id||'').trim();
  if(!/^\d{12}$/.test(id)) fail(400,'学号须为 12 位数字。');
  const student=state.classes[state.active]?.students[id];
  if(!student || student.name!==name)fail(401,'姓名或学号与当前开放年度的名单不符。');
  const user={role:'student',name,id,year:state.active};
  limits.delete(address);login(res,user);return reply(res,200,{user:profile(user)});
 }
 if(path==='/api/roster'){
  only(session,'teacher');
  const {year,students}=data;
  if(typeof year!=='string' || !/^(19|20)\d{2}$/.test(year) || !Array.isArray(students) || students.length>50)fail(400,'请输入四位年度，每年最多 50 人。');
  const existing=state.classes[year]?.students||{};
  const next=Object.create(null);
  for(const row of students){
   const id=String(row?.id||'').trim(), name=String(row?.name||'').trim();
   if(!/^\d{12}$/.test(id)||!name||name.length>50||next[id])fail(400,'请检查姓名、12 位学号，以及重复学号。');
   next[id]=existing[id]?.name===name ? existing[id] : {name,progress:{}};
  }
  save({...state,active:data.activate===true?year:state.active,classes:{...state.classes,[year]:{students:next}}});
  return reply(res,200,exportYear(year));
 }
 if(path==='/api/grade'){
  only(session,'teacher');
  const {year,id,grade,note}=data;
  if(!/^[0-9]{4}$/.test(year)||!/^[0-9]{12}$/.test(id)||!state.classes[year]?.students[id])fail(400,'学生记录无效。');
  if((grade!==null&&(!Number.isFinite(grade)||grade<0||grade>100))||typeof note!=='string'||note.length>500)fail(400,'请核对分数和评语。');
  const next=structuredClone(state);
  Object.assign(next.classes[year].students[id],{grade,note});
  save(next);
  return reply(res,200,exportYear(year));
 }
 if(path==='/api/progress'){
  only(session,'student');
  const {chapter,answers}=data;
  if(!Number.isInteger(chapter)||!keys[chapter])fail(400,'章节编号无效。');
  const next=structuredClone(state);
  const progress=next.classes[session.year].students[session.id].progress;
  const entry=progress[chapter]||{attempts:0};
  const now=new Date().toISOString();
  if(answers!==undefined){
   if(!entry.completedAt&&!entry.attempts)fail(403,'请先在本章末尾确认完成浏览。');
   if(!Array.isArray(answers)||answers.length!==keys[chapter].length||answers.some(choice=>!Number.isInteger(choice)||choice<0||choice>2))fail(400,'请完成本章全部试题。');
   entry.lastAnswers=answers;
   entry.lastScore=answers.reduce((score,choice)=>score+Number(choice===0),0);
   entry.bestScore=Math.max(entry.bestScore??0,entry.lastScore);
   entry.attempts++;
   entry.answeredAt=now;
  }
  else if(data.complete===true){
   if(!entry.openedAt)fail(409,'请先打开本章课程网页。');
   entry.completedAt??=now;
  }else{
   entry.visits=(entry.visits||0)+1;
  }
  entry.openedAt??=now;
  entry.lastActivity=now;
  progress[chapter]=entry;
  save(next);
  return reply(res,200,{entry,progress});
 }
 fail(404,'找不到此功能。');
}

const server=createServer(async(req,res)=>{
 try {
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','same-origin');
  const url=new URL(req.url,'http://localhost');
  if(url.pathname.startsWith('/api/'))return await api(req,res,url);
  if(!['GET','HEAD'].includes(req.method))fail(405,'仅支持阅读。');
  const route=decodeURIComponent(url.pathname);
  const file=resolve(root,'.'+(route==='/'?'/index.html':route));
  const type=mime[extname(file).toLowerCase()];
  if(!file.startsWith(root.endsWith(sep)?root:root+sep)||!type)fail(404,'页面不存在。');
  const protectedImage=['textbook-pages','slide-previews'].some(dir=>file.startsWith(resolve(root,dir)+sep));
  if(protectedImage&&!credentials(req)[1])fail(401,'请先登录。');
  let info;
  try {info=statSync(file);} catch {fail(404,'页面不存在。');}
  if(!info.isFile())fail(404,'页面不存在。');
  res.writeHead(200,{'Content-Type':type,'Content-Length':info.size,'Cache-Control':protectedImage?'private, no-store':'no-cache'});
  if(req.method==='HEAD')return res.end();
  createReadStream(file).on('error',()=>res.destroy()).pipe(res);
 } catch(error){
  if(!error.status) console.error(error);
  if(!res.headersSent)reply(res,error.status||500,{error:error.status?error.message:'服务暂时无法保存数据，请稍后重试。'});
 }
});
const port=Number(process.env.PORT||8790);
server.listen(port,process.env.QM_HOST||'127.0.0.1',()=>console.log('课程服务 http://'+(process.env.QM_HOST||'127.0.0.1')+':'+server.address().port));
