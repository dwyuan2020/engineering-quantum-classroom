const additionalMaterialsCases = [
 [
  ['真空光电阴极','活化 p-GaAs 光电阴极与真空电子枪','光子能量、光吸收、表面逸出','入射光先在 GaAs 中激发载流子，电子扩散至表面后逸入真空，再由电场加速。表面活化改变逸出条件；测量发射电流随波长的变化可评估阴极响应。',['probe','入射光 hν','p-GaAs 阴极','真空电子收集极'],'https://www.slac.stanford.edu/pubs/slacpubs/6750/slac-pub-6918.pdf'],
  ['硅光电二极管','Si p–i–n 二极管、反向偏置读出电路','光子能量与带间激发','达到吸收条件的光子可产生电子–空穴对。耗尽区电场使两类载流子向相反电极运动，外电路记录光电流。改变入射波长，可观察接近吸收边时响应的下降。',['stack','p-Si','i-Si 吸收区','n-Si','光入射','电流读出']],
  ['铟镓氮蓝光 LED','InGaN/GaN 有源区与 p、n 侧接触','离散光子、能量守恒、辐射复合','电子和空穴注入有源区后可复合并发光，光子能量由参与跃迁的初末态差决定。调节合金组分和阱厚可改变发光能量，实际谱峰还受温度和载流子分布影响。',['levels','导带电子态','价带空穴态','发射 hν','InGaN/GaN 有源区']]
 ],
 [
  ['低能电子衍射','Si(111) 表面、LEED 电子枪和荧光屏','物质波、相干散射、表面周期性','低能电子束与最上面数层原子相互作用。表面周期性决定衍射斑点排列，可区分不同表面重构。改变电子能量时，斑点强度还会受多重散射影响。',['diffraction','低能电子束','Si(111) 表面','LEED 斑点']],
  ['晶体与薄膜的中子衍射','Ni 多晶、单色中子束与角分辨探测器','德布罗意波、布拉格衍射','中子的波长同晶面间距可比时，满足布拉格条件的散射方向形成峰。改变探测角并拟合峰位可以估算晶格参数。中子与原子核的散射强度并不简单随原子序数增加。',['diffraction','单色中子束','Ni 晶面','角分辨探测器']],
  ['电子双棱镜全息','薄膜样品、电子双棱镜和 TEM 相机','波函数叠加、相对相位','将穿过样品的物波和未穿过样品的参考波叠加，干涉条纹携带相对相位信息。适当校准后可研究电势或磁通分布；条纹间距和相干度共同限制可恢复的信息。',['interference','样品物波','参考波','电子全息条纹']]
 ],
 [
  ['耦合量子点的电荷态','GaAs/AlGaAs 栅控双量子点与电荷传感器','两态哈密顿量、非对角矩阵元、反交叉','以电子在左、右量子点的局域态为基。栅压调节对角能量，点间隧穿产生非对角耦合。扫描失谐时可从反交叉识别耦合，并用传感器跟踪电子在两点间的分布。',['coupled','左量子点','右量子点','隧穿矩阵元 t']],
  ['硅中磷施主的电子自旋共振','Si:P 与微波谐振腔','矩阵表象、自旋投影、跃迁矩阵元','静磁场给出两个自旋能级，横向微波磁场耦合这两个态。改变微波频率或磁场会出现共振。哈密顿量在自旋基底下写成矩阵，进一步加入磷核自旋可解释超精细结构。',['levels','较高自旋能级','较低自旋能级','横向微波激发','Si:P 施主']],
  ['光纤耦合器的二模模型','熔融石英双光纤耦合器','正交基、线性叠加、耦合矩阵对角化','用两根独立光纤的导模作为基底。相邻时倏逝场重叠，产生对称和反对称超模。两超模的相对相位积累决定出口的功率分配。这是矩阵力学的经典波类比。',['coupled','石英光纤 A','石英光纤 B','倏逝场耦合']]
 ],
 [
  ['磁隧道结','CoFeB/MgO/CoFeB 磁隧道结与电阻读出','自旋极化、自旋相关隧穿','两个铁磁层的相对磁化方向改变穿过 MgO 的有效通道。比较平行与反平行状态的电阻可进行磁状态读出。隧穿选择性还会受到界面结构和轨道对称性的影响。',['stack','CoFeB 自由层','MgO 势垒','CoFeB 参考层','垂直电流','电阻读出']],
  ['反铁磁氧化物','NiO 晶体与磁中子衍射','电子磁矩、交换与反铁磁有序','离子局域磁矩可经氧配位产生交换耦合。在 NiO 的有序相中，相邻的某些磁子晶格磁矩反向排列，磁布拉格峰可用于识别磁结构。图用一对反向子晶格表示有序关系。',['magnetic','Ni 磁子晶格 A','Ni 磁子晶格 B','O 介导的交换']],
  ['金刚石色心磁测量','金刚石 NV⁻ 色心、微波天线和荧光探测器','多电子总自旋、塞曼分裂、态选择读出','NV⁻ 基态为自旋三重态。光泵浦、微波驱动和荧光读出组合成光探测磁共振。磁场沿色心轴的分量改变共振频率，据此可探测局部磁场。',['levels','mₛ = ±1 分支','mₛ = 0 分支','微波驱动','NV⁻ 基态三重态']]
 ],
 [
  ['共振隧穿二极管','GaAs 阱与 AlGaAs 双势垒二极管','有限势阱准束缚态、概率流、共振透射','发射侧载流子能量与阱的准束缚态对齐时，透射增强。改变偏压使它们错开，电流可在某些电压区间随偏压增加而下降。',['barrier','AlGaAs 势垒','GaAs 阱','AlGaAs 势垒','准束缚能级'],'https://journals.aps.org/prb/abstract/10.1103/PhysRevB.46.3948'],
  ['共轭聚合物的吸收','聚(3-己基噻吩)薄膜与紫外–可见分光光度计','π 共轭、有效箱长、前线轨道跃迁','链上相邻 p 轨道重叠形成离域电子态。较长的有效共轭长度通常使吸收向低能移动。实测光谱也受聚集、环境、构象和激子影响，应将势箱关系用作定性起点。',['chain','P3HT 共轭骨架','离域 π 电子','吸收光谱']],
  ['半导体量子点发光','CdSe/ZnS 核壳量子点与荧光读出','三维限域、电子与空穴能级','发光主要来自核内电子和空穴复合。改变 CdSe 核尺寸，量子限域改变有效光学能隙，较小的核通常发出更短波长的光。ZnS 壳可用于减少某些表面缺陷的影响。',['core','CdSe 核','ZnS 壳','荧光 hν']]
 ],
 [
  ['量子限制斯塔克电吸收','InGaAs/InP 多量子阱电吸收调制器','电场扰动、能级位移、波函数重叠','反向电场使阱内势能倾斜，电子和空穴分布向不同方向移动。吸收边和跃迁强度随偏压改变，可把电压调制转换成透射光强的变化。对强场应直接求受场本征态。',['stack','InP 势垒','InGaAs 量子阱','InP 势垒','外加电场','光强调制']],
  ['应力下的硅拉曼谱','单晶 Si 与微区拉曼光谱仪','微扰矩阵、简并解除、振动频率','应变使晶格动力学矩阵发生小变化。将其投影到原有简并光学声子空间，再对角化可预测频率移动或分裂。结合晶向与偏振几何，拉曼谱可用来分析局部应力。',['probe','激光入射','受应力 Si','拉曼移频读出']],
  ['浅施主能级的弱磁场位移','GaAs 中浅施主与远红外磁吸收谱','有效质量类氢模型、轨道塞曼项','先用有效质量和介电常数建立零场类氢能级。弱磁场耦合轨道磁矩，使不同磁量子数的激发态产生能量位移。近简并时在相关子空间中处理，并区分随磁场二次变化的抗磁贡献。',['levels','分裂的激发态','浅施主基态','远红外吸收','GaAs 浅施主']]
 ]
];

const existingMaterialsDiagrams = [
 [['thermal','钢带热辐射','运动钢带表面','红外测温仪'],['probe','X 射线 hν','金属与氧化层','电子能量分析器']],
 [['diffraction','透射电子束','铝合金薄膜','选区衍射斑点'],['diffraction','掠入射电子束','GaAs 外延表面','RHEED 条纹']],
 [['coupled','石墨烯 A 位点','石墨烯 B 位点','pᶻ 轨道间跃迁'],['levels','GaAs 导带','GaAs 价带','吸收 hν','直接带间跃迁']],
 [['stack','Co 铁磁层','Cu 间隔层','Co 铁磁层','面内电流','电阻读出'],['levels','Cr³⁺ 激发态','Cr³⁺ 低能态','红光发射','Al₂O₃:Cr³⁺']],
 [['barrier','AlGaAs 势垒','GaAs 量子阱','AlGaAs 势垒','束缚子带'],['stm','金属 STM 针尖','GaAs(111)B 表面','隧穿电流']],
 [['stack','SiGe 层','应变 Si 层','SiGe 层','晶格失配','能谷分裂'],['levels','塞曼分裂态','参考低能态','磁场 PL','ZnO 激子']]
];

function materialsCaseDiagram(title, spec) {
 const [type,a,b,c,d,e]=spec;
 const {blue,red,gold,gray,ink}=diagramPalette;
 const box=(x,y,w,h,fill)=>['rect',{x,y,width:w,height:h,rx:8,fill,stroke:gray}];
 // A polygon gives arrows a reliable colored head in local SVG rendering.
 function arrow(x,y,u,v,color=blue) {
  const length=Math.hypot(u-x,v-y), dx=(u-x)/length,dy=(v-y)/length;
  const bx=u-12*dx,by=v-12*dy;
  return [diagramLine(x,y,bx,by,color),diagramPath('M'+u+' '+v+' L'+(bx-5*dy)+' '+(by+5*dx)+' L'+(bx+5*dy)+' '+(by-5*dx)+' Z',color,color)];
 }
 let marks;
 switch(type){
  case 'stack':
   marks=[box(150,45,340,45,'#e0edf7'),box(150,92,340,45,'#faead3'),box(150,139,340,45,'#e0edf7'),diagramText(172,73,a),diagramText(172,120,b),diagramText(172,167,c),...(d==='面内电流'?arrow(150,28,490,28,blue):arrow(115,65,115,155,blue)),diagramText(35,d==='面内电流'?33:48,d),...arrow(505,115,560,115,red),diagramText(490,151,e)];break;
  case 'levels': {
   const upward = /吸收|激发|微波/.test(c);
   marks=[...arrow(108,184,108,34,ink),diagramText(70,32,'E'),diagramLine(149,65,460,65,gray),diagramLine(149,161,460,161,gray),diagramText(161,56,a),diagramText(161,184,b),...arrow(302,upward?144:83,302,upward?83:144,upward?blue:gold),diagramText(315,119,c),diagramText(149,220,d)];
   break;
  }
  case 'diffraction':
   marks=[diagramText(45,42,a),...arrow(75,60,270,115,blue),box(191,127,222,42,'#e0edf7'),diagramText(212,156,b),...arrow(285,118,460,65,gold),...arrow(285,118,460,116,gold),box(470,38,120,110,'#eff6fb'),...[[499,62],[525,83],[551,104],[525,124],[551,62]].map(([x,y])=>diagramDot(x,y,4,ink)),diagramText(428,185,c)];break;
  case 'coupled':
   marks=[box(90,90,185,53,'#deedf6'),box(375,90,185,53,'#deedf6'),diagramText(110,123,a),diagramText(391,123,b),...arrow(280,115,370,115,gold),diagramText(242,67,c)];break;
  case 'interference':
   marks=[diagramText(52,61,a),diagramText(52,173,b),...arrow(165,56,300,109,blue),...arrow(165,168,300,115,red),box(315,62,232,105,'#e7eff7'),...[346,372,398,424,450,476,502].map(x=>diagramLine(x,73,x,155,ink)),diagramText(333,192,c)];break;
  case 'barrier':
   marks=[diagramPath('M45 168 H145 V63 H220 V168 H420 V63 H495 V168 H610',ink),diagramText(132,50,a),diagramText(274,190,b),diagramText(408,50,c),diagramLine(238,114,402,114,red),diagramText(272,105,d),...arrow(49,142,132,142,blue)];break;
  case 'magnetic':
   marks=[diagramDot(175,130,25,gray),diagramDot(475,130,25,gray),diagramDot(325,130,17,gold),diagramLine(200,130,450,130,gray),...arrow(175,111,175,52,blue),...arrow(475,151,475,209,red),diagramText(75,236,a),diagramText(426,236,b),diagramText(257,86,c)];break;
  case 'chain':
   marks=[diagramLine(132,125,516,125,ink),...[132,260,388,516].flatMap(x=>[diagramOval(x,102,16,20,blue),diagramOval(x,148,16,20,red),diagramDot(x,125,9,gray)]),diagramText(169,58,a),diagramText(177,199,b),diagramText(466,199,c)];break;
  case 'core':
   marks=[diagramDot(297,125,76,'#d3e8f5'),diagramDot(297,125,45,'#e7aa57'),diagramText(273,129,a),diagramText(75,77,b),diagramLine(129,79,235,94,gray),...arrow(374,119,554,119,gold),diagramText(424,98,c)];break;
  case 'thermal':
   marks=[box(90,155,430,30,'#f6d3ba'),diagramText(133,209,b),box(410,40,155,50,'#e0edf7'),diagramText(434,70,c),...arrow(245,146,420,84,red),...arrow(279,149,434,92,gold),diagramText(194,98,a)];break;
  case 'stm':
   marks=[diagramPath('M232 32 H332 L282 121 Z',ink,'#dae6ef'),box(125,174,333,26,'#e9e0ce'),diagramText(330,67,a),diagramText(158,222,b),...arrow(282,126,282,169,red),diagramText(298,153,c),diagramText(139,148,'真空间隙')];break;
  default:
   marks=[diagramText(52,65,a),...arrow(116,78,237,133,blue),box(185,141,225,48,'#e0edf7'),diagramText(205,171,b),...arrow(337,136,484,81,gold),diagramText(420,66,c)];
 }
 return quantumDiagram(title,'原理示意，尺寸、能级间距和几何比例为示意值。',marks);
}

function appendMaterialsCase(section, entry, diagram) {
 const [title,system,principles,reason,source]=entry;
 const article=el('article','','lesson materials-case');
 article.append(el('h3', title),el('p','材料体系与器件　'+system),el('p','对应量子原理　'+principles,'label'),materialsCaseDiagram(title,diagram),el('p',reason));
 if(source){
  const link=el('a','研究资料');
  link.href=source;article.append(link);
 }
 section.append(article);
}
