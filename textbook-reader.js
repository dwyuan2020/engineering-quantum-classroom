function textbookReader(){
 const section=block('《工程量子力学》在线阅读');
 section.id='textbook-reader';
 section.append(el('p','教材请在课程服务器登录后阅读。'));
 return;
 section.classList.add('chapter-slide-reader');
 const total=207;
 const controls=el('div','','slide-reader-controls');
 const previous=button('上一页',()=>showPage(page-1));
 const next=button('下一页',()=>showPage(page+1));
 const form=el('form','','slide-reader-jump');
 const input=el('input');
 input.id='textbook-page';
 input.type='number';
 input.min=1;
 input.max=total;
 input.required=true;
 const label=el('label','页码');
 label.htmlFor=input.id;
 const submit=el('button','跳转');
 submit.type='submit';
 form.append(label,input,submit);
 form.onsubmit=event=>{event.preventDefault();showPage(input.valueAsNumber);};
 const status=el('span');
 status.setAttribute('aria-live','polite');
 const fullscreen=button('全屏显示',async()=>{
  try {
   if(document.fullscreenElement===section)await document.exitFullscreen();
   else await section.requestFullscreen();
  }catch{status.textContent='当前浏览器无法进入全屏。';}
 });
 fullscreen.hidden=!section.requestFullscreen;
 section.onfullscreenchange=()=>{fullscreen.textContent=document.fullscreenElement===section?'退出全屏':'全屏显示';};
 controls.append(previous,next,form,status,fullscreen);
 const figure=el('figure','','slide-reader textbook-page');
 figure.tabIndex=0;
 figure.setAttribute('aria-label','教材预览，支持左右方向键翻页');
 const image=el('img','','slide-reader-image');
 image.draggable=false;
 image.onerror=()=>{status.textContent='第 '+page+' 页加载失败，请检查登录状态后重试。';};
 figure.append(image);
 figure.onkeydown=event=>{
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
   event.preventDefault();showPage(page+(event.key==='ArrowLeft'?-1:1));
  }
 };
 section.append(controls,figure);
 let page=1;
 function showPage(value){
  if(!Number.isInteger(value)||value<1||value>total)return;
  page=value;
  input.value=page;
  previous.disabled=page===1;
  next.disabled=page===total;
  status.textContent='第 '+page+' / '+total+' 页';
  image.alt='《工程量子力学》第 '+page+' 页';
  image.src='textbook-pages/page-'+String(page).padStart(3,'0')+'.jpg';
 }
 showPage(1);
}
