const courseNotation = (() => {
 const mi = v => '<mi>'+v+'</mi>';
 const mn = v => '<mn>'+v+'</mn>';
 const mo = v => '<mo>'+v+'</mo>';
 const row = v => '<mrow>'+v+'</mrow>';
 const frac = (a,b) => '<mfrac>'+row(a)+row(b)+'</mfrac>';
 const sup = (a,b) => '<msup>'+a+b+'</msup>';
 const sub = (a,b) => '<msub>'+a+b+'</msub>';
 const hat = a => '<mover accent="true">'+mi(a)+mo('^')+'</mover>';
 const matrix = rows => row(mo('(')+'<mtable>'+rows.map(cells=>'<mtr>'+cells.map(cell=>'<mtd>'+cell+'</mtd>').join('')+'</mtr>').join('')+'</mtable>'+mo(')'));
 const symbols = { '−1':mo('−')+mn(1), '−i':mo('−')+mi('i'), i:mi('i') };
 const entries = rows => matrix(rows.map(r=>r.map(x=>symbols[x]||mn(x))));
 const partial = (f,x,n=1) => frac((n===1?mo('∂'):sup(mo('∂'),mn(n)))+f,mo('∂')+(n===1?mi(x):sup(mi(x),mn(n))));
 const psi = mi('ψ'), Psi = mi('Ψ'), eq = mo('='), minus = mo('−'), plus = mo('+');
 const h2 = frac(sup(mi('ℏ'),mn(2)),mn(2)+mi('m'));
 const coords = vars => mo('(')+vars.map(mi).join(mo(','))+mo(')');
 const functionOf = (f,vars) => row(f+coords(vars));
 const wave = functionOf(Psi,['x','y','z','t']), spatial = functionOf(psi,['x','y','z']);
 const sumSecond = f => row(mo('(')+['x','y','z'].map(axis=>partial(f,axis,2)).join(plus)+mo(')'));
 const prefactor = frac(mi('ℏ'),mn('2'));
 const spin = (axis,rows) => sub(hat('S'),mi(axis))+eq+prefactor+entries(rows);
 const c = i => sub(mi('c'),mn(i));
 const energyMatrix = matrix([[sub(mi('H'),mn(11)),sub(mi('H'),mn(12))],[sub(mi('H'),mn(21)),sub(mi('H'),mn(22))]]);
 const state = matrix([[c(1)],[c(2)]]);
 const d = a => frac(mi('d')+a,mi('d')+mi('t'));
 return {
  wave: mi('i')+mi('ℏ')+partial(wave,'t')+eq+minus+h2+sumSecond(wave)+plus+functionOf(mi('V'),['x','y','z','t'])+wave,
  stationary: minus+h2+sumSecond(spatial)+plus+functionOf(mi('V'),['x','y','z'])+spatial+eq+mi('E')+spatial,
  well: minus+h2+frac(sup(mi('d'),mn(2))+functionOf(psi,['x']),mi('d')+sup(mi('x'),mn(2)))+plus+functionOf(mi('V'),['x'])+functionOf(psi,['x'])+eq+mi('E')+functionOf(psi,['x']),
  momentum: ['x','y','z'].map(axis=>sub(hat('p'),mi(axis))+eq+minus+mi('i')+mi('ℏ')+partial('',axis)),
  orbital: [['x','y','z'],['y','z','x'],['z','x','y']].map(([axis,a,b])=>sub(hat('L'),mi(axis))+eq+minus+mi('i')+mi('ℏ')+row(mo('(')+mi(a)+partial('',b)+minus+mi(b)+partial('',a)+mo(')'))),
  spin: [spin('x',[[0,1],[1,0]]),spin('y',[[0,'−i'],['i',0]]),spin('z',[[1,0],[0,'−1']])],
  angular: [
   sup(hat('L'),mn(2))+eq+mn(2)+sup(mi('ℏ'),mn(2))+entries([[1,0,0],[0,1,0],[0,0,1]]),
   sub(hat('L'),mi('z'))+eq+mi('ℏ')+entries([[1,0,0],[0,0,0],[0,0,'−1']]),
   sub(hat('L'),mi('x'))+eq+frac(mi('ℏ'),'<msqrt>'+mn(2)+'</msqrt>')+entries([[0,1,0],[1,0,1],[0,1,0]]),
   sub(hat('L'),mi('y'))+eq+frac(mi('ℏ'),'<msqrt>'+mn(2)+'</msqrt>')+entries([[0,'−i',0],['i',0,'−i'],[0,'i',0]])
  ],
  evolution: mi('i')+mi('ℏ')+matrix([[d(c(1))],[d(c(2))]])+eq+energyMatrix+state,
  eigen: energyMatrix+state+eq+mi('E')+state,
  mean: mo('⟨')+hat('A')+mo('⟩')+eq+matrix([[sup(c(1),mo('*')),sup(c(2),mo('*'))]])+matrix([[sub(mi('A'),mn(11)),sub(mi('A'),mn(12))],[sub(mi('A'),mn(21)),sub(mi('A'),mn(22))]])+state
 };
})();

function addDisplayedEquation(section, markup) {
 const equation = el('div', '', 'display-equation');
 equation.innerHTML = '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+markup+'</math>';
 section.append(equation);
}

const diagramPalette = { blue:'#146b83', red:'#a83a58', gold:'#9c6210', ink:'#1d354f', gray:'#94a8ba' };
function quantumDiagram(title, caption, marks, viewBox = '0 0 650 255') {
 const figure = el('figure', '', 'quantum-diagram');
 const ns = 'http://www.w3.org/2000/svg';
 const svg = document.createElementNS(ns, 'svg');
 svg.setAttribute('viewBox',viewBox);
 svg.setAttribute('role','img');
 svg.setAttribute('aria-label',title);
 const def = document.createElementNS(ns,'defs');
 const marker = document.createElementNS(ns,'marker');
 const identifier = 'arrow-'+title.replace(/\s/g,'');
 for (const [k,v] of Object.entries({id:identifier,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:6,markerHeight:6,orient:'auto'})) marker.setAttribute(k,v);
 const head = document.createElementNS(ns,'path');
 head.setAttribute('d','M0 0 L10 5 L0 10 Z');
 head.setAttribute('fill','context-stroke');
 marker.append(head);def.append(marker);svg.append(def);
 for (const [kind, attrs, label] of marks) {
  const shape=document.createElementNS(ns,kind);
  for(const [key,value] of Object.entries(attrs)) shape.setAttribute(key,value==='arrow'?'url(#'+identifier+')':value);
  if(label) shape.textContent=label;
  svg.append(shape);
 }
 figure.append(svg,el('figcaption',caption));
 return figure;
}
const diagramText = (x,y,label) => ['text',{x,y},label];
const diagramLine = (x1,y1,x2,y2,stroke=diagramPalette.ink,arrow=false) => ['line',{x1,y1,x2,y2,stroke,'stroke-width':2.5,...(arrow?{'marker-end':'arrow'}:{})}];
const diagramPath = (d,stroke=diagramPalette.blue,fill='none') => ['path',{d,stroke,fill,'stroke-width':2.5}];
const diagramOval = (cx,cy,rx,ry,fill) => ['ellipse',{cx,cy,rx,ry,fill}];
const diagramDot = (cx,cy,r,fill) => ['circle',{cx,cy,r,fill}];

function angularDistribution(section) {
 const {blue,red,gray,ink}=diagramPalette;
 section.append(el('h4','氢原子轨道的角向分布'),button('查看 5.5 课件第 18–20 页',()=>openSlideLocator(7,18,20)));
 section.append(el('p','氢原子定态波函数可分为径向部分 Rₙₗ(r) 与角向部分 Yₗₘ(θ,φ)。归一化后，在立体角 dΩ 内找到电子的概率为 |Yₗₘ|²dΩ，其中 dΩ=sinθ dθ dφ。若固定半径比较单位立体角，|Y|² 越大，该方向的概率密度越高。径向分布 r²|R|² 则回答电子离核多远。'));
 section.append(el('p','轨道图必须先看图例。画 |Y| 时，轮廓半径表示振幅绝对值，颜色区分实轨道的正负相位。画 |Y|² 时，图只表示角向概率密度。常见的三维轨道等值面还包含径向部分。“+”和“−”是相位标签，电子电荷始终为负。'));
 section.append(quantumDiagram('s 和 p 轨道角向分布','实轨道截面示意。s 轨道角向各向同性。pₓ 两瓣振幅相反，yz 平面为角节点。',[
  diagramDot(145,125,50,blue), diagramText(120,205,'s 轨道'),diagramText(140,132,'+'),
  diagramLine(285,125,560,125,gray),diagramLine(423,52,423,198,gray),
  diagramPath('M423 125 C355 35 312 78 314 125 C312 172 355 215 423 125 Z',ink,red),
  diagramPath('M423 125 C491 35 534 78 532 125 C534 172 491 215 423 125 Z',ink,blue),
  diagramText(346,132,'−'),diagramText(489,132,'+'),diagramText(550,116,'x'),diagramText(375,225,'pₓ：yz 节面')
 ]));
 section.append(el('p','在成键方向上，轨道的振幅、相位与对称性决定重叠能否相加。以核间轴为基准，沿轴端对端重叠形成 σ 型相互作用，轴两侧的侧向重叠形成 π 型相互作用。若重叠积分中的正负贡献因对称性恰好抵消，对应耦合可为零。两个有效重叠的轨道组合后，成键态通常增加核间电子密度，反键态在核间出现节点。'));
}

function coPlatinumBond(section) {
 const {blue,red,gold,gray,ink}=diagramPalette;
 section.append(el('h4','CO 在 Pt(111) 顶位吸附的成键示意'),button('相关课件：5.5 第 19–20 页',()=>openSlideLocator(7,19,20,'CO/Pt(111) 是网页延伸案例。对应课件页介绍角向波函数和电子云。')));
 const orange='#ac4d13', teal='#087884', phasePlus='#e8d9fa', phaseMinus='#d4e9f9';
 const lobe=(x,y,rx,ry,phase,stroke,rotation=0)=>[
  ['ellipse',{cx:x,cy:y,rx,ry,fill:phase==='+'?phasePlus:phaseMinus,stroke,'stroke-width':2,transform:'rotate('+rotation+' '+x+' '+y+')'}],
  diagramText(x-5,y+5,phase)
 ];
 const atom=(x,y,label,fill)=>[diagramDot(x,y,13,fill),diagramText(x-(label==='Pt'?8:5),y+5,label)];
 function transfer(x,y1,y2,color) {
  const base=y2- Math.sign(y2-y1)*11;
  return [diagramLine(x,y1,x,base,color),diagramPath('M'+(x-6)+' '+base+' L'+x+' '+y2+' L'+(x+6)+' '+base+' Z',color,color)];
 }
 const marks=[
  ['rect',{x:10,y:9,width:365,height:355,rx:14,fill:'#fff8ef',stroke:'#e4b28c'}],
  ['rect',{x:385,y:9,width:365,height:355,rx:14,fill:'#effbfc',stroke:'#8bc6cb'}],
  diagramText(28,38,'① σ 给电子：CO 5σ → Pt d(z²)'),
  diagramText(403,38,'② π 反馈给电子：Pt d(xz) → CO 2π*'),
  diagramLine(180,52,180,336,gray),diagramLine(520,52,520,336,gray),
  diagramLine(54,262,306,262,gray),diagramLine(414,262,686,262,gray),
  ...[86,273].flatMap(x=>atom(x,262,'Pt','#e4ebf0')),
  ...[425,615].flatMap(x=>atom(x,262,'Pt','#e4ebf0')),
  ...lobe(180,157,26,38,'+',orange),...lobe(180,90,13,21,'−',orange),
  ...lobe(180,224,20,29,'+',orange),...lobe(180,302,20,29,'+',orange),
  ...lobe(148,262,22,11,'−',orange),...lobe(211,262,22,11,'−',orange),
  ...atom(180,76,'O','#efc3ce'),...atom(180,116,'C','#dce4ea'),...atom(180,262,'Pt','#bdcbd7'),
  ...transfer(249,133,230,orange),
  diagramText(201,145,'5σ'),diagramText(232,304,'d(z²)'),
  diagramText(36,347,'沿吸附轴重叠；横向短瓣为环带截面'),
  ...lobe(485,82,23,13,'−',teal),...lobe(555,82,23,13,'+',teal),
  ...lobe(481,128,27,15,'+',teal),...lobe(559,128,27,15,'−',teal),
  ...lobe(492,230,13,25,'+',teal,-42),...lobe(548,230,13,25,'−',teal,42),
  ...lobe(492,294,13,25,'−',teal,42),...lobe(548,294,13,25,'+',teal,-42),
  ...atom(520,82,'O','#efc3ce'),...atom(520,128,'C','#dce4ea'),...atom(520,262,'Pt','#bdcbd7'),
  ...transfer(644,230,127,teal),
  diagramText(589,105,'2π*'),diagramText(568,305,'d(xz)'),
  diagramText(409,347,'轴两侧相位相反；仅画出一组 π 通道')
 ];
 section.append(quantumDiagram('CO/Pt(111) 顶位吸附的 σ 和 π 轨道相互作用',
  '橙色箭头表示 CO→Pt 的 σ 给电子，青色箭头表示 Pt→CO 的 π 反馈给电子。紫、浅蓝及 +／− 标记轨道相位。两幅图画的是同一顶位构型的两种相互作用。',marks,'0 0 760 374'));
 section.append(el('p','碳端 5σ 沿吸附轴与 Pt 上具有 σ 对称性的态耦合。Pt 的已占据 dπ 态可向 CO 的 2π* 反馈给电子，这要求侧向轨道具有相匹配的 π 对称性。2π* 是相对于 C–O 键的反键轨道，反馈占据倾向于削弱 C–O 键。实际吸附能和振动频移还受到其他电子相互作用以及覆盖度的影响。'));
 section.append(el('h4','Pt–CO 界面的两种反键组合'));
 const boundary=(y)=>['line',{x1:55,y1:y,x2:435,y2:y,stroke:'#8c5060','stroke-width':2,'stroke-dasharray':'7 5'}];
 section.append(quantumDiagram('Pt–CO 界面 σ 型反键组合',
  'σ 型反键组合示意。沿吸附轴相对的 CO 5σ 与 Pt d(z²) 振幅异号，界面附近出现节点，Pt–C 之间的电子密度降低。',
  [
   diagramLine(230,20,230,347,gray),
   ...lobe(230,131,33,35,'+',orange),...lobe(230,79,15,19,'−',orange),
   ...lobe(230,224,25,32,'−',orange),...lobe(230,309,25,31,'−',orange),
   ...lobe(193,267,24,10,'+',orange),...lobe(267,267,24,10,'+',orange),
   boundary(178),
   ...atom(230,45,'O','#efc3ce'),...atom(230,101,'C','#dce4ea'),...atom(230,267,'Pt','#bdcbd7'),
   diagramText(290,129,'CO 5σ'),diagramText(290,228,'Pt d(z²)'),diagramText(292,169,'Pt–C 界面节点')
  ],'0 0 480 355'));
 section.append(quantumDiagram('Pt–CO 界面 π 型反键组合',
  'π 型反键组合示意。轴的左右两侧各有一对异号的相向瓣，形成界面节点。竖直虚线表示包含吸附轴的 π 节面在图中的截线。',
  [
   ['line',{x1:230,y1:17,x2:230,y2:346,stroke:gray,'stroke-width':2,'stroke-dasharray':'4 4'}],
   ...lobe(190,58,25,12,'−',teal),...lobe(270,58,25,12,'+',teal),
   ...lobe(183,122,32,16,'+',teal),...lobe(277,122,32,16,'−',teal),
   ...lobe(194,214,16,28,'−',teal,-42),...lobe(266,214,16,28,'+',teal,42),
   ...lobe(194,301,16,28,'+',teal,42),...lobe(266,301,16,28,'−',teal,-42),
   boundary(174),
   ...atom(230,58,'O','#efc3ce'),...atom(230,122,'C','#dce4ea'),...atom(230,257,'Pt','#bdcbd7'),
   diagramText(318,126,'CO 2π*'),diagramText(318,220,'Pt d(xz)'),diagramText(317,164,'Pt–C 界面节点')
  ],'0 0 480 355'));
 section.append(el('p','这里的“反键”针对 Pt–C 界面。孤立 CO 的 2π* 已经对分子内部的 C–O 键呈反键性，但它与 Pt 的 dπ 态还可以形成界面的成键与反键组合。虚线只示意节点位置，实际节点形状和能级占据须由电子结构计算确定。'));
 const ref=el('a','参考：CO/Pt(111) 成键与 Blyholder 模型');
 ref.href='https://www.sciencedirect.com/science/article/pii/S0039602898000429';
 section.append(ref);
}

function appendCourseVisuals(item, chapter, lesson) {
 const key=chapter+'/'+lesson;
 const section=el('section','','course-visuals');
 const {blue,red,gold,gray,ink}=diagramPalette;
 const equation = (title,values) => {section.append(el('h4',title)); values.forEach(value=>addDisplayedEquation(section,value));};
 const q=courseNotation;
 if(key==='1/2'){
  equation('三维含时薛定谔微分方程',[q.wave]);
  equation('外势与时间无关时的三维定态方程',[q.stationary]);
  equation('一维定态方程',[q.well]);
 }else if(key==='2/0'){
  equation('坐标表象中的动量与轨道角动量算符',[...q.momentum,...q.orbital]);
 }else if(key==='2/3'){
  equation('l = 1 时 L²、Lz、Lx、Ly 的矩阵',[...q.angular]);
  section.append(el('p','基底顺序为 Y₁₁、Y₁₀、Y₁,₋₁。矩阵的第 j 列来自算符作用于第 j 个基矢后的展开系数。'));
  equation('二态基底中的含时方程、定态方程与期望值',[q.evolution,q.eigen,q.mean]);
 }else if(key==='3/0'){
  equation('Sz 表象中的三个自旋算符',[...q.spin]);
  section.append(spinProjectionDiagram());
 }else if(key==='4/0'){
  section.append(el('h4','1,3-丁二烯的离域 π 系统'));
  const carbons=[120,255,390,525];
  section.append(quantumDiagram('四个 p 轨道形成共轭 π 系统','相邻碳原子上的 p 轨道平行排列，可连续侧向重叠。两色区分轨道相位。',[
   diagramPath('M69 90 C132 51 214 51 270 76 C342 50 459 51 576 90 Q570 109 69 90Z',blue,'#d4edf3'),
   diagramPath('M69 165 C132 204 214 204 270 181 C342 205 459 204 576 165 Q570 146 69 165Z',red,'#f8dce4'),
   diagramLine(120,128,525,128,ink),
   ...carbons.flatMap(x=>[diagramOval(x,96,19,25,blue),diagramOval(x,160,19,25,red),diagramDot(x,128,11,gray)]),
   diagramText(140,32,'四个平行 p 轨道沿碳链侧向重叠'),diagramText(183,232,'4 个 π 电子填充最低两个 π 分子轨道')
  ]));
  section.append(el('p','图示最低 π 组合的相位。在 1,3-丁二烯中，四个 p 轨道生成四个 π 分子轨道，4 个 π 电子填入最低两个。中间的 C₂–C₃ 键由离域获得部分双键性质。'));
 }else if(key==='4/3'){
  section.append(el('h4','有限势垒中的电子隧穿'));
  section.append(quantumDiagram('有限势垒和散射波','波形画的是定态波函数实部的示意。势垒内为指数解的组合，右侧仍有透射波。',[
   ['rect',{x:248,y:55,width:140,height:160,fill:'#e9eef3'}],
   diagramPath('M35 204 H248 V55 H388 V204 H615',ink),
   diagramLine(35,122,615,122,gray),
   diagramPath('M35 121 Q49 65 65 121 T95 121 T125 121 T155 121 T185 121 T215 121 T247 121 Q278 154 304 149 Q355 145 388 145 Q402 132 415 145 T442 145 T469 145 T496 145 T523 145 T550 145 T577 145',blue),
   diagramText(72,45,'入射与反射'),diagramText(270,83,'势垒内'),diagramText(462,100,'透射波'),diagramText(58,114,'E'),diagramText(261,44,'V₀')
  ]));
  section.append(el('p','有限矩形势垒内的解是增长与衰减指数函数的组合。两端匹配波函数及其导数得到透射振幅，透射率由概率流之比确定。'));
 }else if(key==='4/4'){
  angularDistribution(section);
  coPlatinumBond(section);
  section.append(el('h4','氢原子能级与跃迁'));
  section.append(quantumDiagram('玻尔氢能级跃迁','氢原子主能级随 n 增大逐渐靠近电离阈值。向下箭头所示跃迁发射光子，反向跃迁吸收相同能量的光子。',[
   diagramLine(88,217,88,26,ink,true),diagramText(30,37,'能量'),
   ...[[50,'电离阈值'],[75,'n = 3'],[115,'n = 2'],[212,'n = 1']].flatMap(([y,label])=>[diagramLine(120,y,480,y,gray),diagramText(500,y+5,label)]),
   diagramLine(270,76,270,113,red,true),diagramText(290,100,'发射 hν = E₃ − E₂'),
   diagramLine(185,210,185,117,blue,true),diagramText(200,162,'吸收 hν = E₂ − E₁')
  ]));
  section.append(el('h4','多电子原子的平均场近似'),button('查看 5.5 课件第 30–35 页',()=>openSlideLocator(7,30,35)));
  section.append(quantumDiagram('电子间排斥到有效势','左图表示某个电子与其他电子的排斥，右图用球平均的有效势示意平均场近似。',[
   diagramDot(144,125,18,gold),diagramText(126,154,'原子核'),
   ...[[50,75],[211,75],[65,190],[223,166]].flatMap(([x,y])=>[diagramDot(x,y,10,blue),diagramLine(144,125,x,y,gray)]),
   diagramLine(276,125,355,125,ink,true),diagramText(281,106,'球平均'),
   diagramDot(478,127,74,'#d5e6f6'),diagramDot(478,127,52,'#b8d7ed'),diagramDot(478,127,29,'#8fc0dd'),diagramDot(478,127,11,gold),
   diagramText(417,230,'中心有效势 Veff(r)')
  ]));
  section.append(el('p','中心场近似将电子与其他电子的排斥作用用平均势表示，与原子核的吸引合并为 Veff(r)。在自洽计算中，用有效势求轨道，再由轨道更新电子密度和有效势。Slater 屏蔽常数可用于初步估算有效核电荷。'));
 }
 if(section.children.length){section.id='course-visuals-'+chapter+'-'+lesson;item.append(section);}
}
