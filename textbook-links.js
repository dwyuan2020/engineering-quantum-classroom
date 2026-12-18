
const textbookTopicPages = [
 [[8,9],[9,10,10],[12,13,12],[15,12]],
 [[26,27],[33,34,34],[39,40],[43,44,44]],
 [[54,56,57],[55,63,55],[63,64,61],[69,70,72]],
 [[84,87],[89,90,87],[94,95,92],[101,103,102],[98,106,104]],
 [[118,123],[128,126],[131,131],[133,134],[137,146]],
 [[160,161],[162,162],[163,164],[167,170]]
];
const textbookLessonPages = [[9,12,15],[26,33,39,43],[54,55,63,69],[89,101,94,106],[118,126,130,132,137],[160,162,163,167]];

function textbookPageButton(page, chapter, anchor){
 const link=button('教材第 '+page+' 页',()=>{
  portal(2);
  const reader=document.getElementById('textbook-reader');
  reader.showPage(page);
  const back=button('返回知识点',()=>start(chapter,anchor||'lessons'));
  reader.append(back);
  jump('textbook-reader');
 });
 return link;
}
