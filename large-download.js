function courseDownload(link,name){
 if(location.protocol==='file:')return;
 if(name!=='第四章 自旋与全同粒子-ydw-2026-v.pptx')return;
 link.href='#';
 link.onclick=async event=>{
  event.preventDefault();
  if(link.dataset.loading)return;
  link.dataset.loading='true';link.textContent='正在准备第四章课件…';
  try{
   const chunks=await Promise.all(['ch4-a.bin','ch4-b.bin'].map(async part=>{
    const res=await fetch('materials/'+part);
    if(!res.ok)throw Error('Download failed');
    return res.arrayBuffer();
   }));
   const url=URL.createObjectURL(new Blob(chunks,{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'}));
   const a=document.createElement('a');a.href=url;a.download=name;a.click();
   setTimeout(()=>URL.revokeObjectURL(url),30000);
   link.textContent=name;
  }catch{link.textContent='第四章课件加载失败，点击重试';}
  finally{delete link.dataset.loading;}
 };
}