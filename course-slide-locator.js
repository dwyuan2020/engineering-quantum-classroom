// Each chapter group contains one reference per outer knowledge node, in map order.
// A reference is [deck index, first page, optional last page, optional "related" note].
const slideReferences = [
 [
  [[0,27,28],[0,28,31]],
  [[0,29,31],[0,32,33],[0,33,33,'该页讲光量子假说；光子动量是网页补充。']],
  [[0,35,36],[0,34,37],[0,35,37]],
  [[0,38,41],[0,36,38]]
 ],
 [
  [[1,5,6],[1,7,8]],
  [[1,25,28],[1,29,33],[1,26,28,'从课件的概率密度出发，电荷密度和泊松方程是网页延伸。']],
  [[1,39,42],[1,43,49]],
  [[1,51,54],[1,53,55],[1,53,55]]
 ],
 [
  [[2,7,14],[2,12,19],[2,20,30]],
  [[2,15,17],[2,40,42],[2,12,17]],
  [[2,33,39],[2,40,43],[2,33,39]],
  [[2,44,52],[2,58,67],[2,52,67]]
 ],
 [
  [[3,6,14],[3,15,27]],
  [[3,21,23],[3,25,27],[3,15,20]],
  [[3,34,35],[3,38,43],[3,28,37]],
  [[3,54,63],[3,75,81],[3,65,72]],
  [[3,46,53],[3,93,96],[3,82,92]]
 ],
 [
  [[4,5,11],[4,19,32]],
  [[5,7,12],[5,13,15]],
  [[5,17,25],[5,26,30]],
  [[6,4,10],[6,11,16]],
  [[7,12,27],[7,28,40]]
 ],
 [
  [[8,4,5],[8,7,9]],
  [[8,9,12],[8,10,13]],
  [[8,13,15],[8,15,17]],
  [[8,6,6,'此页展示外场解除简并；简并子空间对角化是网页延伸。'],[8,6]]
 ]
];

const lessonSlideGroups = [[1,2,3],[0,-1,0,3],[0,-1,0,3],[0,1,0,4],[0,-1,0,3,4],[0,-1,0,3]];

function buildSlideLocator(chapter, group, leaf) {
 const items = slideReferences[chapter][group] || [];
 const refs = leaf == null ? items : [items[leaf]].filter(Boolean);
 const entry = el('div', '', 'slide-locator');
 entry.append(el('strong', '对应 PPT 课件'));
 const used = new Set();
 for (const [deckIndex, start, end = start, note] of refs) {
  const key = [deckIndex,start,end].join('/');
  if (used.has(key)) continue;
  used.add(key);
  const label = start === end ? '第 '+start+' 页' : '第 '+start+'–'+end+' 页';
  const chapterPart = chapter === 4 ? ['5.1','5.2–5.3','5.4','5.5'][deckIndex-4]+' · ' : '';
  entry.append(button(chapterPart+label, () => openSlideLocator(deckIndex, start, end, note)));
 }
 const pages=textbookTopicPages[chapter]?.[group];
 if(pages && leaf!==null)entry.append(textbookPageButton(pages[leaf??0],chapter,'radial-topic-'+group+(leaf===undefined?'':'-'+leaf)));
 return entry;
}

const chapterDecks = [[0],[1],[2],[3],[4,5,6,7],[8]];
const deckTitles = ['量子论的提出','量子力学的建立','力学量算符及矩阵力学','自旋与全同粒子','5.1 势阱','5.2–5.3 一维线性谐振子','5.4 势垒','5.5 原子结构','定态微扰理论'];
function openSlideLocator(index, first, last, note) {
 const chapter = chapterDecks.findIndex(indices => indices.includes(index));
 let section = document.getElementById('embedded-chapter-ppt');
 if (Number(section?.dataset.chapter ?? -1) !== chapter) {
  start(chapter);
  section = document.getElementById('embedded-chapter-ppt');
 }
 section.showSlide(index, first, note);
 jump(section.id);
 section.querySelector('figure').focus({preventScroll:true});
}

function embedChapterSlides(chapter) {
 const indices = chapterDecks[chapter];
 const section = block('课件在线阅读');
 section.id = 'embedded-chapter-ppt';
 section.dataset.chapter = chapter;
 const controls = el('div','','slide-reader-controls');
 const select = el('select');
 select.setAttribute('aria-label','选择课件');
 for (const index of indices) {
  const option = el('option',deckTitles[index]);
  option.value = index;
  select.append(option);
 }
 select.onchange = () => setDeck(Number(select.value));
 const previous = button('上一页', () => show(page-1));
 const next = button('下一页', () => show(page+1));
 const form = el('form','','slide-reader-jump');
 const label = el('label','跳到第');
 const input = el('input');
 input.type = 'number';
 input.min = 1;
 input.step = 1;
 input.required = true;
 input.id = 'slide-reader-page';
 label.htmlFor = input.id;
 const submit = el('button','跳转');
 submit.type = 'submit';
 form.append(label,input,el('span','页'),submit);
 form.onsubmit = event => {event.preventDefault();show(input.valueAsNumber);};
 const status = el('span');
 status.setAttribute('aria-live','polite');
 const context = el('p','','slide-context');
 const fullscreen = button('全屏显示', async () => {
  if (document.fullscreenElement === section) {
   await document.exitFullscreen();
  } else {
   try { await section.requestFullscreen(); }
   catch { status.textContent = '当前浏览器无法进入全屏。'; }
  }
 });
 fullscreen.hidden = !section.requestFullscreen;
 section.onfullscreenchange = () => {
  fullscreen.textContent = document.fullscreenElement === section ? '退出全屏' : '全屏显示';
 };
 section.classList.add('chapter-slide-reader');
 controls.append(select,previous,next,form,status,fullscreen);
 const preview = el('img','','slide-reader-image');
 preview.draggable = false;
 const figure = el('figure','','slide-reader');
 figure.tabIndex = 0;
 figure.setAttribute('aria-label','课件预览，支持左右方向键翻页');
 figure.append(preview);
 figure.onkeydown = event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
   event.preventDefault();
   show(page + (event.key === 'ArrowLeft' ? -1 : 1));
  }
 };
 section.append(controls,context,figure);
 let index, pages, page;
 function setDeck(deckIndex) {
  index = deckIndex;
  select.value = index;
  pages = courseSlideDecks[index].pages;
  input.max = pages.length;
  context.hidden = true;
  show(1);
 }
 function show(n) {
  if (!Number.isInteger(n) || n < 1 || n > pages.length) return;
  page = n;
  const sourcePage = pages[page-1];
  input.value = String(page);
  status.textContent = '第 '+page+' / '+pages.length+' 页'+(sourcePage === page ? '' : ' · 原课件第 '+sourcePage+' 页');
  previous.disabled = page === 1;
  next.disabled = page === pages.length;
  preview.alt = deckTitles[index]+' 第 '+page+' 页';
  preview.src = 'slide-previews/'+index+'/'+sourcePage+'.jpg?v=23';
 }
 section.showSlide = (deckIndex, sourcePage, note) => {
  if (!indices.includes(deckIndex)) return;
  setDeck(deckIndex);
  const position = pages.indexOf(sourcePage);
  if (position !== -1) show(position+1);
  context.textContent = note || '';
  context.hidden = !note;
 };
 setDeck(indices[0]);
}

const workedSlidePages = [
 [37,32],
 [10,43,5,28,28,39,49,55,55,28],
 [67,16,12,22,28,25,37,60,40,66],
 [25,71,26,52,49,44,43,72,77,95],
 [[4,8],[7,40],[4,10],[4,25],[5,12],[5,25],[6,14],[7,17],[7,19],[7,34]],
 [10,15,10,10,15,14,15,6,16,6]
];

const guideSlidePages = [
 [27,33,35,37,42],
 [5,5,28,29,31,43,44,10,10,10,7,10,49,49,55,28,10,49],
 [12,18,13,8,41,43,58,58,50,12,16,18,18,25,25,37,22,18,50,60,67,67],
 [22,29,30,34,14,18,17,10,11,14,95,35,15,22,24,18,26,37,43,46,57,59,61,62,67,71,72,79,79,95,44,41,22,22,31,58,54,47,71,72,49,44,83,79,47],
 [[5,12],[4,8],[4,5],[6,4],[5,13],[4,13],[4,19],[4,28],[5,7],[5,22],[6,16],[4,14],[4,25],[6,4],[4,8],[4,13],[4,14],[5,17],[5,25],[5,25],[6,4],[5,22],[5,25],[6,6],[6,4],[7,6],[7,19],[7,17],[6,4],[7,17],[7,19],[7,40],[7,43]],
 [7,16,15,6,17,3,15,15,10,15,17,15,15,15,10,10,10]
];

const relatedSlideTopics = [
 [[27,/黑体|辐射|普朗克|紫外|维恩/],[33,/光子|光量子|光电|爱因斯坦|波粒|动量/],[35,/波尔|玻尔|Bohr|定态轨道|角动量量/],[37,/氢光谱|氢原子|能级|跃迁/],[38,/旧量子|索末菲/],[25,/经典|量子论/]],
 [[7,/衍射|戴维森|电子显微/],[5,/德布罗意|物质波|波粒/],[55,/流密度|概率流|透射|几率流|守恒/],[28,/归一|密度|Born|概率|波函数性质/],[31,/叠加/],[43,/定态|不含时/],[39,/薛定谔|平面波|算符|势能/],[25,/波函数|波包/]],
 [[60,/角动量.*矩阵|矩阵.*角动量/],[16,/对易.*动量|坐标.*动量/],[25,/角动量|球谐/],[12,/厄米|厄密|自伴/],[40,/共同本征|同时|完全集/],[43,/测不准|不确定/],[37,/平均|期望|方差|测量/],[22,/箱归一|周期|动量本征/],[50,/基底|希尔伯特|狄拉克|态矢|换基/],[66,/演化|含时/],[58,/矩阵|表象/],[18,/本征|正交|完备/],[8,/算符/]],
 [[10,/盖拉赫|格拉赫|Stern/],[12,/塞曼|精细/],[26,/沿.*测量|泡利|矩阵|投影/],[43,/Slater|行列式/],[46,/两个电子|两电子|三重态|单重态|单态/],[79,/洪特|基谱|半满/],[71,/非同科|光谱项|光谱支项/],[57,/耦合|总角动量/],[95,/交换|铁磁|反铁磁/],[35,/玻色|费米|泡利不相容/],[31,/交换对称|反对称|全同/],[15,/自旋/]],
 [[[7,40],/电离能|结合能/],[[7,34],/Slater|屏蔽|有效核电荷/],[[7,31],/平均场|中心力场|多电子/],[[7,19],/角向|角度分布|成键|轨道重叠|Pt/],[[7,17],/径向|半径|节点/],[[7,22],/氢原子|量子数/],[[6,16],/扫描隧道|STM/],[[6,7],/隧穿|势垒|透射/],[[5,25],/升降|产生算符|湮灭|选择定则/],[[5,22],/占有数|数算符/],[[5,12],/谐振|零点/],[[4,25],/共轭|丁二烯|箱长/],[[4,28],/尺寸|量子点|限域/],[[4,13],/二维|三维|简并/],[[4,8],/势阱|势箱|边界/]],
 [[6,/斯塔克|塞曼|简并.*分裂|简并微扰/],[16,/适用|近简并|失效/],[14,/混合系数|一阶波函数|波函数修正/],[15,/二阶|二级|两能级|二能级/],[10,/一级|一阶|基态能量/],[3,/跃迁|含时/],[7,/微扰|近似/]]
];

function appendRelatedSlide(parent, chapter, ...segments) {
 const topics = relatedSlideTopics[chapter];
 const primary = segments[0] || '';
 const other = segments.slice(1).join(' ');
 const topic = topics.find(([, pattern]) => pattern.test(primary)) ||
               topics.find(([, pattern]) => pattern.test(other));
 const overview = [23,1,1,3,[4,1],1][chapter];
 appendSlideLink(parent,chapter,topic ? topic[0] : overview,
                 topic ? '相关原理' : '本章课件导读');
}

function appendSlideLink(parent, chapter, target, description = '相关原理或例题') {
 const [deck,page] = Array.isArray(target) ? target : [chapterDecks[chapter][0],target];
 const number = courseSlideDecks[deck].pages.indexOf(page)+1;
 if (!number) return;
 const row = el('div','','slide-locator');
 row.append(button(description+' · '+deckTitles[deck]+'第 '+number+' 页',
  () => openSlideLocator(deck,page,page,description)));
 parent.append(row);
}
