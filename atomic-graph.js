const atomicTopics=[["光谱项推求 · 环状图","spectral-ring","从电子组态求基态支项",[["写出电子组态",["最低能量排布","按能量最低原则、泡利不相容原理及适用的洪特规则写出基态组态。","例如 Si 的开壳层为 3p²。"],["识别开壳层","闭壳层对总 L 和 S 的贡献均为零，推求时先找开壳层。","Si 的闭壳层部分可略去，只处理 3p²。"],["排除禁态","同一亚层的等价电子必须满足反对称性。","p² 的允许项为 ³P、¹D、¹S。"]],["选择基谱项",["先确定 S","在允许项中先选总自旋 S 最大的一项或一组项。","p² 中可得 S=1，自旋多重度是 2S+1=3。"],["再确定 L","在最大 S 的允许项中选最大 L。","Si 3p² 的三重项为 L=1，对应字母 P。"],["写出项符号","用左上标 2S+1 和字母 L 标记基谱项。","Si 的基谱项为 ³P。"]],["确定 J 支项",["列出允许 J","J 从 |L−S| 到 L+S，步长为 1。","³P 的三个支项为 ³P₀、³P₁、³P₂。"],["未半满与过半满","在适用的单一开壳层 LS 耦合情形下，未半满选最小 J，过半满选最大 J。","Si 的 p² 未半满，选择 J=0。"],["半满壳层","半满壳层的最大自旋基谱项有 L=0，故 J=S。","例如 p³ 的 ⁴S 项只有 J=3/2。"]],["检查结果与应用",["基态支项","用右下标 J 标记同一项下的具体能级。","Si 的基态支项为 ³P₀。"],["检查宇称","组态宇称由 (−1)^(Σlᵢ) 决定。","p² 是偶宇称，He 1s¹2p¹ 是奇宇称。"],["光谱归属","用光谱项和 J 标记跃迁的初末态，能级差给出光子能量。","自由离子项也可作为解释过渡金属离子光谱的起点。"]]],[["0-2","1-0","在泡利原理允许的项内选择最大自旋"],["1-2","2-0","给定 L、S 后列出 J 支项"],["2-1","3-0","按亚层填充情况确定基态支项"],["0-1","3-1","开壳层组态给出宇称"]]],["中心力场与 Slater 规则 · 环状图","slater-ring","从平均场估算电离能",[["建立中心力场",["电子间排斥","多电子哈密顿量含电子间的库仑排斥，通常不能精确分离成独立的单电子方程。","中心力场把其他电子的作用近似并入球对称平均势。"],["有效单电子势","单电子有效势由核吸引与其他电子的平均作用组成。","在有效库仑近似下，可以用 Z_eff 估算轨道束缚强度。"],["径向方程","球对称势中将波函数分解为径向部分与球谐函数。","径向方程含 V_eff(r) 和离心项 ℏ²l(l+1)/(2mₑr²)。"]],["计算屏蔽与轨道能",["Slater 分组","先写原子或离子的电子组态，选定电子，再按 Slater 规则分组。","对 He 的 1s 电子，另一个 1s 电子贡献屏蔽 0.30。"],["有效核电荷","将各组电子的屏蔽贡献相加得 σᵢ，再计算 Z_eff,i=Z−σᵢ。","He 的 1s 电子有 Z_eff≈1.70，He⁺ 的 1s 电子有 Z_eff=2。"],["类氢轨道能","用 εᵢ≈−13.6 eV × Z_eff,i²/nᵢ² 粗估单电子轨道能量。","He 每个 1s 电子约为 −39.3 eV。"]],["比较前后总能量",["重算离子组态","移走一个电子后，剩余电子所受屏蔽会改变，应按新组态重新估计。","He⁺ 只有一个电子，轨道能量约为 −54.4 eV。"],["近似总能量","课件以占据轨道能量和粗估各电荷态的总能量。一般自洽平均场需处理电子间作用的重复计数。","按此粗估，E(He)≈−78.6 eV。"],["逐级电离能","第 q 电离能为 E(Aᵠ⁺)−E(A⁽ᵠ⁻¹⁾⁺)。选择相应电荷态的基态总能量。","I₁(He)≈−54.4−(−78.6)=24.2 eV。"]],["结合能与材料应用",["轨道能与结合能","轨道本征能 εᵢ 在此模型中为负。实验常把移除电子所需能量报为正值。","指定轨道的移除能会受末态弛豫影响，简单轨道能量只可作近似。"],["第一电离与逐级电离","第一电离针对气态中性原子，后续电离针对相应气态离子。","估算第二电离能时须比较一价与二价离子的能量。"],["光电子能谱","有效核电荷及屏蔽有助于理解内层束缚能趋势。","XPS 化学位移的分析还需结合化学环境和电离末态。"]]],[["0-1","1-1","有效核电荷提供简化中心势的参数"],["1-2","2-1","由占据轨道能量粗估各电荷态总能量"],["2-0","1-0","电荷态改变后重新按组态计算屏蔽"],["2-2","3-1","逐级电离取相邻电荷态的能量差"]]]];
const atomicColors=['#9d315c','#176b88','#72518b','#367550'];
function atomicGraph(chapter){
 const [heading,sectionId,rootLabel,branches,relations]=atomicTopics[chapter-3];
 const section=block(heading);section.id=sectionId;
 section.append(el('p','选取节点查看公式、求解步骤和应用。实线连接同一主题，虚线表示跨主题的联系。'));
 const scroll=el('div','','atomic-scroll'),canvas=el('div','','atomic-canvas');
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 860 620');svg.setAttribute('aria-hidden','true');
 canvas.append(svg);scroll.append(canvas);section.append(scroll);
 const detail=el('div','','atomic-detail');detail.setAttribute('aria-live','polite');section.append(detail);
 const positions=new Map(),buttons=new Map();

 function point(r,a){return [430+1.30*r*Math.cos(a),310+r*Math.sin(a)];}
 function line(a,b,color,dashed=false){
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');
  const [x,y]=positions.get(a),[u,v]=positions.get(b);
  p.setAttribute('d','M'+x+' '+y+' C'+((x+u)/2)+' '+y+' '+((x+u)/2)+' '+v+' '+u+' '+v);
  p.setAttribute('stroke',color);p.setAttribute('fill','none');p.setAttribute('stroke-width',dashed?'1.5':'2');
  if(dashed)p.setAttribute('stroke-dasharray','5 5');svg.append(p);
 }
 function select(i,j){
  const branch=branches[i],id=i+'-'+j,[title,body,example]=branch.slice(1)[j];
  for(const [key,b] of buttons)b.setAttribute('aria-pressed',String(key===id));
  detail.replaceChildren(el('h3',title),el('p',body),el('p',example,'formula'));
  appendRelatedSlide(detail, /光谱项|洪特|交换|磁性/.test(title) ? 3 : chapter,title,body);
  const related=el('ul');
  for(const [from,to,label] of relations){
   if(id!==from&&id!==to)continue;
   const [a,b]=(id===from?to:from).split('-').map(Number);
   const item=el('li');item.append(el('span',label+' '),button(branches[a][b+1][0],()=>select(a,b)));related.append(item);
  }
  if(related.children.length)detail.append(el('h4','跨主题关联'),related);
 }
 function node(id,label,pos,type,ink,action){
  const b=action?button(label,action):el('div',label);
  b.className='atomic-node '+type;b.style.left=(pos[0]/8.6)+'%';b.style.top=(pos[1]/6.2)+'%';b.style.setProperty('--ink',ink);
  positions.set(id,pos);canvas.append(b);
  if(type==='leaf')buttons.set(id,b);
 }
 node('root',rootLabel,[430,310],'root','#20315d');
 branches.forEach((branch,i)=>{
  const color=atomicColors[i],a=-Math.PI/2+i*Math.PI/2,id='branch-'+i;
  node(id,branch[0],point(132,a),'branch',color,()=>select(i,0));line('root',id,color);
  branch.slice(1).forEach(([title],j)=>{
   const key=i+'-'+j;
   node(key,title,point(251,a+(j-1)*0.42),'leaf',color,()=>select(i,j));line(id,key,color);
  });
 });
 for(const [a,b] of relations)line(a,b,'#8e9fb5',true);
 select(0,0);
}
