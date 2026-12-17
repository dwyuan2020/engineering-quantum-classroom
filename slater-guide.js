function slaterScreeningGuide(lesson){
 const panel=el('section','','slater-guide');panel.id='slater-screening';
 panel.append(el('h4','Slater 规则 · 屏蔽常数计算图解'));
 const flow=el('ol','','slater-flow');
 const steps=[
  ['按顺序分组','(1s) · (2s, 2p) · (3s, 3p) · (3d) · (4s, 4p) · (4d) · (4f) · …'],
  ['选定目标电子','确定目标属于 1s、ns/np 还是 nd/nf。同组计数时扣除目标电子。'],
  ['计算各组贡献','按下表查每个电子的系数，乘以该类电子数，再相加。'],
  ['求有效核电荷','σᵢ = ΣⱼNⱼwⱼ，　Z_eff,i = Z − σᵢ']
 ];
 for(const [title,message] of steps){
  const item=el('li');item.append(el('strong',title),el('p',message));flow.append(item);
 }
 panel.append(flow);
 const wrapper=el('div','','slater-table-wrap');
 const table=el('table','','slater-table');
 table.append(el('caption','每个其他电子对目标电子的屏蔽贡献'));
 const head=el('thead'),header=el('tr');
 for(const value of ['目标电子','同组其他电子','目标组内侧的电子','目标组外侧的电子']){
  const cell=el('th',value);cell.scope='col';header.append(cell);
 }
 head.append(header);table.append(head);
 const body=el('tbody');
 const rows=[
  ['1s','0.30','无','0'],
  ['ns 或 np（n ≥ 2）','0.35','n−1 层各 0.85；n−2 及更内各 1.00','0'],
  ['nd 或 nf','0.35','分组表中位于目标组左侧，各 1.00','0']
 ];
 for(const [name,...cells] of rows){
  const row=el('tr'),label=el('th',name);label.scope='row';row.append(label);
  for(const value of cells)row.append(el('td',value));
  body.append(row);
 }
 table.append(body);wrapper.append(table);panel.append(wrapper);
 panel.append(el('p','内组与外组按图中的分组顺序判断。例如，对 3d 电子，(3s, 3p) 是内组，虽然主量子数同为 3。'));
 const examples=el('div','','slater-examples');
 const data=[
  ['Cl 的 3p 电子（Z = 17）','组态为 (1s)²(2s,2p)⁸(3s,3p)⁷。同组余 6 个电子，另有 n−1 层 8 个、更内层 2 个。','σ = 6×0.35 + 8×0.85 + 2×1.00 = 10.90，　Z_eff = 6.10'],
  ['Zn 的 3d 电子（Z = 30）','组态为 (1s)²(2s,2p)⁸(3s,3p)⁸(3d)¹⁰(4s,4p)²。目标组左侧有 18 个电子，同组余 9 个，右侧 4s 电子贡献为零。','σ = 18×1.00 + 9×0.35 = 21.15，　Z_eff = 8.85']
 ];
 for(const [title,desc,result] of data){
  const block=el('article');block.append(el('h5',title),el('p',desc),el('p',result,'formula'));examples.append(block);
 }
 panel.append(examples);
 panel.append(button('查看电离能求解的环状图',()=>jump('slater-ring')));
 lesson.append(panel);
}