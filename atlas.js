// Knowledge point IDs use zero-based chapter and section indexes.
const conceptLinks=[
 ['0.0','0.1','能量量子与能级跃迁'],['0.1','0.2','圆轨道推广到周期运动'],['0.2','1.0','用驻波条件理解圆轨道量子化'],
 ['0.1','4.4','从玻尔能级进入库仑势的量子解'],['1.0','1.1','用波函数描述物质波'],['1.1','1.2','由动力学方程求波函数'],
 ['1.2','1.3','方程与共轭式相减得到概率守恒'],['1.1','2.0','从位置概率推广到力学量测量'],
 ['1.2','2.3','在选定基底中写成本征矩阵方程'],['2.0','2.1','用对易关系判断共同本征态'],['2.1','2.2','对易子约束测量结果的分散程度'],
 ['2.0','2.3','算符投影到基底给出矩阵元'],['2.0','3.0','自旋分量是可测力学量'],['2.3','3.0','用泡利矩阵表示自旋'],
 ['3.0','3.1','耦合单粒子角动量得到总角动量'],['3.1','3.2','等价电子的光谱项受交换对称性约束'],
 ['3.2','3.3','反对称条件影响交换能'],['3.1','4.4','用轨道量子数判定总角动量与宇称'],
 ['1.2','4.0','用边界条件离散化能谱'],['1.2','4.1','二次势给出等间隔能谱'],['4.1','4.2','用升降算符构造能量本征态'],
 ['1.3','4.3','用概率流定义反射率与透射率'],['4.0','4.3','同样匹配波函数，分别求束缚态与散射态'],
 ['1.2','4.4','球对称库仑势可分离变量'],['2.1','4.4','共同本征态由 H、L²、L_z 标记'],
 ['4.0','5.0','取势阱精确解作零级解'],['4.4','5.3','从简并原子能级分析外场分裂'],
 ['2.3','5.1','微扰矩阵的对角元给出一阶能量'],['5.0','5.1','按扰动强度展开到一阶'],
 ['5.1','5.2','非对角元决定态混合与二阶能量'],['5.2','5.3','能量分母接近零时改用子空间方法']
];
function knowledgeAtlas(){
 const atlas=block('量子力学知识导图');atlas.id='knowledge-atlas';
 atlas.append(el('p','按“课程 → 章节 → 知识点”展开。点击知识点，在下方查看它与其他知识点的联系。'));
 const layout=el('div','','atlas-layout'),root=el('div','量子力学','atlas-root'),tree=el('div','','atlas-tree');
 const detail=el('div','','atlas-detail');detail.setAttribute('aria-live','polite');
 const nodes=new Map();
 const concept=id=>{const [i,j]=id.split('.').map(Number);return sections[i][j];};
 function select(id){
  const [i,j]=id.split('.').map(Number),[title,desc,formula]=concept(id);
  for(const [key,node] of nodes)node.setAttribute('aria-pressed',String(key===id));
  const heading=el('h3',title);
  detail.replaceChildren(heading,el('p',desc),el('p',formula,'formula'),button('进入原小节',()=>{show(i);jump('lesson-'+j);}));
  const links=el('div','','atlas-network');
  for(const [from,to,verb] of conceptLinks){
   if(id!==from&&id!==to)continue;
   const other=id===from?to:from;
   const peer=button(concept(other)[0],()=>select(other));
   const here=el('strong',title);
   links.append(edge(id===from?here:peer,verb,id===from?peer:here));
  }
  detail.append(el('h3','关联知识图谱'),links);
 }
 sections.forEach((chapter,i)=>{
  const branch=el('details','','atlas-branch');branch.open=i===0;
  const summary=el('summary','第 '+(i+1)+' 章　'+course[i][0]);
  const children=el('ul','','atlas-points');
  chapter.forEach(([label],j)=>{
   const id=i+'.'+j,item=el('li');
   const node=button(label,()=>select(id));nodes.set(id,node);item.append(node);children.append(item);
  });
  branch.append(summary,children);tree.append(branch);
 });
 layout.append(root,tree);atlas.append(layout,detail);select('0.0');
}
