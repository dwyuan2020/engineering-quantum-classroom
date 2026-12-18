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
  card.append(el('h3',title),el('p',formula,'formula'),el('p',body));appendRelatedSlide(card,i,title,body);s.append(card);
 }
}

const main=document.getElementById('content');
const nav=document.getElementById('navigation');
let selected=-1;
let scores={};
try{if(!courseHosted)scores=JSON.parse(localStorage.getItem('qm-best-v2')||'{}')||{}}catch{}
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
 textbookReader();
}
const studyGuide = [
 ['从黑体辐射和氢原子线状光谱入手，理解经典理论遇到的困难，以及能量量子化和定态假设如何引入。', [
  '黑体辐射与普朗克假设：理解能量单元 hν 和振子能量取离散值的含义。',
  '波尔氢原子模型：掌握定态、角动量量子化和跃迁频率条件，能求能级、轨道半径和谱线波长。',
  '威尔逊–索末菲量子化：理解对周期运动施加量子化条件的方法，并说明旧量子论的贡献与局限。']],
 ['从微观粒子的波粒二象性出发，用波函数描述状态，再用薛定谔方程描述状态演化。', [
  '德布罗意关系：用 λ = h/p 联系动量与物质波波长，理解电子衍射。',
  '波函数和统计解释：用 |ψ|² 表示概率密度，理解归一化、概率流和态叠加。',
  '薛定谔方程：区分含时方程与定态方程，理解定态的概率分布为何不随时间改变。']],
 ['从坐标表象的波函数出发，学习如何用线性厄米算符表示力学量，并用矩阵计算本征值和测量概率。', [
  '算符的基本性质：线性、厄米性、对易关系及共同本征态。',
  '本征值与测量：掌握可能测量值、出现概率、平均值和不确定关系。',
  '表象与矩阵：用列向量表示量子态，用矩阵表示算符，能从给定矩阵求简单体系的本征值和本征态。']],
 ['从原子光谱和磁场实验理解电子自旋，再用交换对称性与角动量耦合处理全同粒子和多电子原子。', [
  '自旋与实验：了解斯特恩–盖拉赫实验，掌握自旋磁矩、泡利矩阵及自旋测量。',
  '全同粒子：区分玻色子与费米子，理解交换对称性、泡利不相容原理和 Slater 行列式。',
  '多电子角动量：用 LS 耦合确定 L、S、J，写出光谱项和支项，并用洪特规则判断基态。']],
 ['通过典型势场的精确解理解束缚态、能量量子化和隧穿，再过渡到多电子原子的近似处理。', [
  '一维势阱：用边界条件求本征能量与波函数，解释量子尺寸效应。',
  '线性谐振子：掌握能级、零点能、升降算符与粒子数表象。',
  '势垒：用波函数衔接条件分析反射、透射和量子隧穿。',
  '氢原子：理解中心势分离变量、量子数，以及电子云的径向与角向分布。',
  '多电子原子：理解中心力场近似，用 Slater 屏蔽规则估算有效核电荷和电离能。']],
 ['从可精确求解的模型出发，学习如何在已知本征态的基础上近似求解受扰体系，重点掌握定态微扰。', [
  '建立未扰体系与微扰项，判断微扰相对于相关能级间隔是否足够小。',
  '非简并定态微扰：求能量的一、二阶修正，以及态的一阶修正。',
  '简并定态微扰：在简并子空间内对角化微扰矩阵，判断能级是否分裂。',
  '了解含时微扰、变分法、紧束缚近似与密度泛函方法各自处理的问题。']]
];

function addStudyGuide(chapter, intro) {
 const [overview, topics] = studyGuide[chapter];
 intro.append(el('h3', '学习内容提要'), el('p', overview), el('h3', '学习的主要内容'));
 const list = el('ul');
 topics.forEach(topic => list.append(el('li', topic)));
 intro.append(list);
}
const summaryEquations = [
 [
  ['量子化与光谱','Eₙ = nhν；L = nℏ；hν = |Eᵢ − E_f|','分别表示普朗克振子、波尔轨道角动量和原子跃迁的光子能量。'],
  ['旧量子论的周期量子化','∮ p dq = nh','对周期运动的作用量施加量子化条件。']
 ],
 [
  ['物质波与概率','λ = h/p；ρ = |Ψ|²；∫ |Ψ|² dx = 1','归一化积分取遍粒子可达的整个空间。'],
  ['一维含时薛定谔方程','iℏ ∂Ψ/∂t = −[ℏ²/(2m)] ∂²Ψ/∂x² + VΨ','给定势能后，方程决定波函数的时间演化。'],
  ['一维定态薛定谔方程','−[ℏ²/(2m)] ψ″ + Vψ = Eψ；Ψ(x,t) = ψ(x)e^(−iEt/ℏ)','势能与时间无关时，用边界条件求能量本征值。']
 ],
 [
  ['厄米算符的积分关系','∫ φ* (Âψ) dx = ∫ (Âφ)* ψ dx','两函数须属于算符定义域。例如动量算符的边界条件应使分部积分的边界项消失。'],
  ['坐标表象的算符对应','x̂ = x；p̂ₓ = −iℏ∂/∂x；Ĥ = p̂ₓ²/(2m) + V(x)；[x̂,p̂ₓ] = iℏ','位置算符乘以 x，动量算符对 x 求导。'],
  ['矩阵力学','cᵢ = ⟨i|ψ⟩；Aᵢⱼ = ⟨i|Â|j⟩；Av = av；⟨A⟩ = c†Ac','在正交归一基底中，态是列向量，算符是矩阵。测得本征值 a 的概率为 ⟨ψ|Pₐ|ψ⟩。'],
  ['矩阵形式的时间演化','iℏ dc/dt = Hc；dA_H/dt = (i/ℏ)[H_H,A_H] + (∂A/∂t)_H','前式是固定基底中的薛定谔方程，后式是海森堡表象的算符运动方程。']
 ],
 [
  ['自旋算符','Ŝᵢ = (ℏ/2)σᵢ；[Ŝᵢ,Ŝⱼ] = iℏ Σₖ εᵢⱼₖŜₖ；Ŝ²|s,mₛ⟩ = ℏ²s(s+1)|s,mₛ⟩；Ŝ_z|s,mₛ⟩ = ℏmₛ|s,mₛ⟩','电子的 s = 1/2，mₛ = ±1/2。'],
  ['费米子波函数','Ψ(x₁,…,x_N) = det[χⱼ(xᵢ)]/√(N!)','χⱼ 为正交归一的自旋轨道，xᵢ 同时包含空间和自旋坐标。交换两个粒子坐标，相当于交换行列式两行。'],
  ['光谱项与支项','<sup>2S+1</sup><i>L</i><sub>J</sub>；J = |L−S|, |L−S|+1, …, L+S','电子总自旋为 S，总轨道角动量 L 用 S、P、D、F…表示。按泡利原理确定允许项，再用洪特规则判定基项及最低支项。']
 ],
 [
  ['一维无限深势阱','ψₙ(x) = √(2/a) sin(nπx/a)；Eₙ = n²π²ℏ²/(2ma²)','阱内 0 &lt; x &lt; a，阱外波函数为零。由两端边界条件得到 n = 1, 2, …。'],
  ['一维谐振子的升降算符','a = √(mω/(2ℏ)) x̂ + i p̂/√(2mℏω)；[a,a†] = 1；Ĥ = ℏω(a†a + 1/2)','a† 是 a 的伴随算符。a|n⟩ = √n|n−1⟩，a†|n⟩ = √(n+1)|n+1⟩，Eₙ = ℏω(n + 1/2)。'],
  ['势垒与隧穿','κ = √[2m(V₀−E)]/ℏ；T ∝ e^(−2κa)','矩形势垒宽 a，E &lt; V₀。指数比例适用于 κa ≫ 1 的厚势垒近似。'],
  ['氢原子定态','ψₙₗₘ = Rₙₗ(r)Yₗₘ(θ,φ)；Eₙ = −μe⁴/[2(4πε₀)²ℏ²n²]；P(r) = r²|Rₙₗ(r)|²','μ 为约化质量。n 决定非相对论氢原子能量，l 决定轨道角动量大小，m 决定其 z 分量，mₛ 决定电子自旋的 z 分量。'],
  ['中心力场近似与电离能','[−(ℏ²/2mₑ)∇² + V_eff(r)]φᵢ = εᵢφᵢ；σᵢ = Σⱼ Nⱼwⱼ；Z_eff,i = Z−σᵢ；εᵢ ≈ −13.6(Z_eff,i/nᵢ)² eV','类氢轨道能量式是估算。第 q 次电离能由总能量差 I_q = E(A^q+) − E(A^((q−1)+)) 给出；相互作用体系的总能量通常不能直接用轨道能量相加。']
 ],
 [
  ['非简并定态微扰','H = H₀ + λV；Eₙ⁽¹⁾ = Vₙₙ；Eₙ⁽²⁾ = Σₘ≠ₙ |Vₘₙ|²/(Eₙ⁽⁰⁾−Eₘ⁽⁰⁾)','Vₘₙ = ⟨m⁽⁰⁾|V|n⁽⁰⁾⟩。总能量写成 Eₙ⁽⁰⁾ + λEₙ⁽¹⁾ + λ²Eₙ⁽²⁾ + …。'],
  ['波函数的一阶修正','|n⁽¹⁾⟩ = Σₘ≠ₙ |m⁽⁰⁾⟩ Vₘₙ/(Eₙ⁽⁰⁾−Eₘ⁽⁰⁾)','适用于未扰能级非简并且耦合相对于相关能级差足够小的情形。简并时先在简并子空间对角化微扰。']
 ]
];

function appendSummaryEquations(section, index) {
 for (const [title, equation, explanation] of summaryEquations[index]) {
  const item = el('article', '', 'lesson');
  const formula = el('p', '', 'formula');
  formula.innerHTML = equation;
  item.append(el('h4', title), formula, el('p', explanation));
  appendRelatedSlide(item,index,title,explanation);
  section.append(item);
 }
}

function showCourseSummary() {
 if(!mayBrowse())return;
 setTab(-1);
 main.replaceChildren();
 [...nav.children].forEach(item => item.setAttribute('aria-current', 'false'));
 nav.lastElementChild.setAttribute('aria-current', 'page');
 block('课程总结');
 course.forEach(([title], index) => {
  const section = block('第 ' + (index + 1) + ' 章　' + title);
  addStudyGuide(index, section);
  section.append(el('h3', '关键公式'));
  appendSummaryEquations(section, index);
  if (index === 4) slaterScreeningGuide(section);
  section.append(button('查看本章', () => start(index)));
 });
 window.scrollTo(0, 0);
}
const lectureFocus = {
 '0/0': [
  ['普朗克量子假说', '黑体腔壁中频率固定为 ν 的振子只能取离散能量，能量交换以 hν 为单位。温度固定时，高频振子的能量量子较大，热激发受到抑制，因而黑体谱在高频端衰减。','Eₙ = nhν，n = 0, 1, 2, …']
 ],
 '0/1': [
  ['1. 定态轨道假说','电子只能在某些允许的轨道上运动。在同一条允许轨道上，电子能量保持恒定，不连续辐射。'],
  ['2. 跃迁能级假说','电子从高能级跃迁到低能级时发射光子，反向跃迁时吸收光子。谱线频率由初末能级差决定。','hν = |E_f − E_i|'],
  ['3. 轨道角动量量子化假说','允许的圆轨道须满足角动量量子化。联立库仑力提供向心力的关系，可求出轨道半径和能量。这里 μ 是电子与原子核的约化质量。','μvr = nℏ，n = 1, 2, …；rₙ ∝ n²；Eₙ ∝ −1/n²']
 ],
 '3/0': [
  ['电子自旋与实验','电子自旋是内禀角动量。电子的自旋量子数为 1/2，沿任意给定方向的投影测量只有两个结果。斯特恩–盖拉赫实验用非均匀磁场分离银原子束，两束对应磁矩投影的量子化。','S² = 3ℏ²/4；S_z 的本征值为 ±ℏ/2'],
  ['如何计算自旋测量概率','在 S_z 表象写成 α|↑⟩ + β|↓⟩。沿 z 测量得到 +ℏ/2 和 −ℏ/2 的概率分别为 |α|² 和 |β|²。沿 x 测量时，先投影到 S_x 的本征态 (|↑⟩ ± |↓⟩)/√2。','Ŝᵢ = (ℏ/2)σᵢ；Pₓ(±) = |α ± β|²/2']
 ],
 '3/1': [
  ['自旋–轨道耦合如何分裂能级','在 LS 耦合近似下，先分别合成总轨道角动量 L 和总自旋 S，再合成为 J。等效自旋–轨道项 A L̂·Ŝ 使同一 L、S 的光谱项按 J 分裂，A 的定义含所用的角动量单位。','J = |L−S|, …, L+S；ΔE_J = Aℏ²[J(J+1)−L(L+1)−S(S+1)]/2'],
  ['从电子组态推求光谱项','先确定开壳层及电子是否等价，再按泡利原理列出允许的微观态。把微观态按 M_L、M_S 归类，以每组 (L,S) 的 (2L+1)(2S+1) 个投影态逐项扣除，再列出各项的 J。闭壳层的 L、S 均为零。','光谱项 ²ˢ⁺¹L；光谱支项 ²ˢ⁺¹L_J；L = 0,1,2,3 对应 S、P、D、F'],
  ['例：p² 组态的基谱支项','p 亚层有 6 个自旋轨道，任选 2 个得到 15 个微观态，可分解为 ³P、¹D、¹S，对应 9、5、1 个态。依洪特规则，先取最大 S，再在该 S 下取最大 L。p² 未半满，³P 中最小 J 的 ³P₀ 为最低支项。半满开壳层的洪特基态中 L = 0，因此 J = S。']
 ],
 '3/2': [
  ['交换的是完整粒子坐标','全同粒子无法用物理性质加以区分。交换操作同时交换空间坐标与自旋坐标。玻色子波函数交换后保持原符号，费米子波函数交换后反号。两者的概率密度都保持不变。','P₁₂Ψ = ±Ψ；P₁₂² = 1'],
  ['构建电子波函数','两电子分别占据正交自旋轨道 χₐ 和 χᵦ 时，将两种指派反对称相减。多电子情况下用 Slater 行列式。两个电子占据同一个自旋轨道时，行列式有两列相同而为零。','Ψ = [χₐ(1)χᵦ(2) − χᵦ(1)χₐ(2)]/√2'],
  ['单重态、三重态与空间对称性','两电子的单重自旋态是反对称组合 (↑↓−↓↑)/√2，须配合对称空间部分。三重自旋态有 ↑↑、(↑↓+↓↑)/√2、↓↓ 三个分量，须配合反对称空间部分。']
 ],
 '4/0': [
  ['共轭分子：先确定 π 电子和有效箱长','把沿直链离域的 π 电子近似为一维无限深势箱中的独立粒子。每个共轭碳贡献一个 π 电子，按两个自旋相反的电子占据一个空间轨道填充。对 2k 个 π 电子，最高占据轨道为 n=k，最低空轨道为 n=k+1。','Eₙ = n²h²/(8mₑL²)'],
  ['从能级差求吸收波长','计算相邻前线轨道的能差，再令光子能量 hc/λ 等于该能差。若同系列分子的有效箱长约随链长增加，能隙整体减小，吸收峰向长波方向移动。有效箱长和键长交替会影响数值。','ΔE = Eₖ₊₁ − Eₖ = (2k+1)h²/(8mₑL²)；λ = hc/ΔE'],
  ['例：由 460 nm 估算有效箱长','含 8 个 π 电子的链型共轭分子取 k=4。由波长反推箱长，代入电子质量，得到 L ≈ 1.12 nm。这个 L 是模型的有效长度。','L = √[(2k+1)hλ/(8mₑc)]']
 ]
};

function appendLectureFocus(item, chapter, lesson) {
 const topics = lectureFocus[chapter + '/' + lesson];
 if (!topics) return;
 const section = el('section', '', 'lecture-focus');
 section.append(el('h4', '重点掌握'));
 for (const [title, explanation, equation] of topics) {
  section.append(el('h5', title), el('p', explanation));
  if (equation) section.append(el('p', equation, 'formula'));
  appendRelatedSlide(section,chapter,title,explanation);
 }
 item.append(section);
}
function chapter(i){
 const c=course[i], sub=sections[i];
 const intro=block('第 '+(i+1)+' 章　'+c[0]);addStudyGuide(i,intro);
 if(scores[i]!==undefined)intro.append(el('p','本章最高分 '+scores[i]+' / 10','label'));
 const shortcuts=el('div','','shortcuts');
 for(const [label,id] of [['分章图谱','map'],['按小节学习','lessons'],['基本概念','core-questions'],['关键公式与专题图谱','textbook-equations'],['章末习题','worked-problems'],['学习指导书习题','guide-exercises'],['工程应用','applications'],['随堂测试','test']]){if(id!=='test'||canAnswer(i))shortcuts.append(button(label,()=>jump(id)));}
 shortcuts.append(button('在线查看 PPT',()=>jump('embedded-chapter-ppt')));
 intro.append(shortcuts); radialCourse(i);
 embedChapterSlides(i);
 appendRadialReadings(i);
 const map=block('本章知识图谱');map.id='map';map.append(el('p','各扇区代表一个小节，等分显示。'));pie(map,sub.map(row=>[row[0],1]),j=>jump('lesson-'+j));
 sub.forEach((row,j)=>map.append(edge(el('strong',j===0?c[0]:sub[j-1][0]),relations[i][j],button(row[0],()=>jump('lesson-'+j)))));
 const lesson=block('按小节学习');lesson.id='lessons';
 sub.forEach(([title,desc,formula],j)=>{
  const item=el('article','','lesson');item.id='lesson-'+j;
  item.append(el('h3',/^[0-9]/.test(title)?title:(i+1)+'.'+(j+1)+'　'+title),el('p',desc),el('p',formula,'formula'));item.append(buildSlideLocator(i,lessonSlideGroups[i][j],null),textbookPageButton(textbookLessonPages[i][j],i,item.id));expandLesson(item,i,j);appendLectureFocus(item,i,j);appendCourseVisuals(item,i,j);if(i===4&&j===4)slaterScreeningGuide(item);lesson.append(item);
 });
 const summary=block('本章关键公式'); summary.id='chapter-summary-equations'; appendSummaryEquations(summary,i);
 textbookEquations(i);foundations(i);
 chapterCoreQuestions(i);chapterWorkedExamples(i);chapterMaterialsCases(i);chapterGuideExercises(i);
 if(canAnswer(i))quiz(i);else readingEnd(i);
}
function quiz(i){
 if(!canAnswer(i))return;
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
  appendRelatedSlide(field,i,prompt,choices[0]);
  const note=el('p','','feedback');note.hidden=true;field.append(note);feedback.push(note);
  form.append(field);answers.push(choices[0]);
 });
 const result=el('p','','result');result.setAttribute('role','status');
 const submit=el('button','提交并查看答案');submit.type='submit';
 const reset=button('重新作答',()=>{form.reset();feedback.forEach(x=>x.hidden=true);result.textContent='';});
 form.onsubmit=async e=>{
  e.preventDefault();const values=new FormData(form);let score=0;
  if(courseHosted&&courseUser?.role==='student'){
   submit.disabled=true;
   try{await recordChapter(i,answers.map((_,q)=>Number(values.get('q'+q))));}
   catch(error){result.textContent='测验未保存。'+error.message;return;}
   finally{submit.disabled=false;}
  }
  feedback.forEach((node,q)=>{
   const good=values.get('q'+q)==='0';score+=Number(good);node.hidden=false;
   node.dataset.ok=String(good);node.textContent=good?'正确。':'正确答案：'+answers[q];
  });
  if(!courseHosted){scores[i]=Math.max(scores[i]||0,score);try{localStorage.setItem('qm-best-v2',JSON.stringify(scores))}catch{}}
  result.textContent='本次得分 '+score+' / 10。本章最高分 '+(scores[i]??score)+' / 10。';progress();
  const scoreLine=main.querySelector('.label');
  if(scoreLine)scoreLine.textContent='本章最高分 '+(scores[i]??score)+' / 10';
  result.scrollIntoView({block:'nearest'});
 };
 const actions=el('div','','shortcuts');actions.append(submit,reset);form.append(actions,result);s.append(form);
}
function show(i){
 if(!mayBrowse())return;
 selected=i;main.replaceChildren();
 if(i<0)overview();else {
  chapter(i);
  if(courseUser?.role==='student')recordChapter(i).then(()=>{
   if(selected===i&&document.getElementById('finish-reading'))document.getElementById('finish-reading').disabled=false;
  }).catch(error=>{
   if(selected===i)main.prepend(el('p','浏览记录未保存。'+error.message,'feedback'));
  });
 }
 [...nav.children].forEach((b,j)=>b.setAttribute('aria-current',String(j===selected+1)));
}
nav.append(button('全书知识导图与图谱',()=>show(-1)));
course.forEach((c,i)=>nav.append(button('第 '+(i+1)+' 章　'+c[0],()=>show(i))));
progress();