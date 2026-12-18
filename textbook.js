// The reference equations below are authored markup, not user-supplied HTML.
const fraction=(num,den)=>'<span class="eq-frac"><span>'+num+'</span><span>'+den+'</span></span>';
const keyTopics={
 0:[['量子化与光谱','E = hν = '+fraction('hc','λ'),'光子能量由频率决定。原子跃迁中，光子的能量等于上下能级的能量差。']],
 1:[['含时薛定谔方程','iℏ'+fraction('∂Ψ','∂t')+' = ĤΨ，　Ĥ = −'+fraction('ℏ²','2m')+'∇² + V','若势能与时间无关，可分离时间因子与空间波函数。'],
 ['定态本征方程','Ψ(<b>r</b>,t) = ψ(<b>r</b>) e<sup>−iEt/ℏ</sup>，　Ĥψ = Eψ','E 是能量本征值。定态的空间概率密度不随时间变化。']],
 2:[['算符的矩阵表示','A<sub>ij</sub> = ⟨i|Â|j⟩，　|ψ⟩ = Σ<sub>j</sub> c<sub>j</sub>|j⟩','在正交归一基底中，矩阵第 j 列是 Â|j⟩ 的展开系数。'],
 ['矩阵本征方程','Σ<sub>j</sub> A<sub>ij</sub>c<sub>j</sub> = ac<sub>i</sub>，　A<b>c</b> = a<b>c</b>','将 Â|ψ⟩=a|ψ⟩ 左乘 ⟨i| 即得。有限维矩阵可由 det(A−aI)=0 求本征值，再求并归一化本征向量。']],
 3:[['怎样读光谱项和光谱支项','<sup>2S+1</sup>L<sub>J</sub>，　J = |L−S|, |L−S|+1, …, L+S','左上标是自旋多重度 2S+1。L 对应 S、P、D、F 等字母，分别代表总轨道角动量量子数 0、1、2、3。右下标 J 是总角动量量子数。上标 ° 标记奇宇称。'],
 ['由组态求基态支项','P = (−1)<sup>Σᵢlᵢ</sup>，　Si 3p² → <sup>3</sup>P<sub>0</sub>','等价电子先满足泡利约束。按 LS 耦合下的洪特规则选最大 S，再在该 S 下选最大 L。单一开壳层未半满时基态常取最小 J，超过半满时取最大 J。Si 的 3p² 欠半满，因此基态支项取 J=0。']],
 4:[['一维无限深势阱 · 建模与通解','ψ″ + k²ψ = 0，　k² = '+fraction('2mE','ℏ²')+'，　ψ = A sin(kx) + B cos(kx)','取阱内 0<x<L 的势能为零，阱外势能无限高，阱外波函数为零。'],
 ['一维无限深势阱 · 边界与归一化','ψ(0)=ψ(L)=0，　k<sub>n</sub> = '+fraction('nπ','L')+'，　n=1,2,…','由左端边界得 B=0，由右端边界得 kL=nπ。n=0 只给出零函数。用 ∫₀ᴸ|ψ|²dx=1 确定振幅。'],
 ['一维无限深势阱 · 本征解','ψ<sub>n</sub>(x)=√(2/L) sin(nπx/L)，　E<sub>n</sub> = '+fraction('n²π²ℏ²','2mL²'),'同一 n 下阱宽加倍，能量变为原来的四分之一。共轭分子势箱模型可用这一尺度关系解释吸收红移的趋势。'],
 ['多电子原子 · 中心力场','ĥ<sub>eff</sub> = −'+fraction('ℏ²','2mₑ')+'∇² + V<sub>eff</sub>(r)，　ĥ<sub>eff</sub>ψ<sub>i</sub> = ε<sub>i</sub>ψ<sub>i</sub>','把其他电子的作用并入平均势。球对称近似下，单电子方程可分离径向函数和角向函数。Slater 规则进一步用有效核电荷估计屏蔽。'],
 ['Slater 规则与逐级电离能','Z<sub>eff,i</sub> = Z − σ<sub>i</sub>，　ε<sub>i</sub> ≈ −13.6 eV × '+fraction('(Z−σ<sub>i</sub>)²','n<sub>i</sub>²')+'，　I<sub>q</sub> = E(A<sup>q+</sup>) − E(A<sup>(q−1)+</sup>)','先分别写出电离前后的组态，再按 Slater 规则重算屏蔽常数。课件中的轨道能量和用于粗估总能量。一般的自洽平均场总能量还需处理电子相互作用的重复计数。'],
 ['He 第一电离能 · 计算示例','σ<sub>1s</sub>=0.30，　E(He)≈−78.6 eV，　E(He⁺)≈−54.4 eV，　I₁≈24.2 eV','He 中两个 1s 电子各取 Z_eff=1.70。He⁺ 只剩一个电子，屏蔽为零。比较两种电荷态的总能量估计，得到第一电离能。']],
 5:[['非简并定态微扰','E<sub>n</sub><sup>(1)</sup> = ⟨n⁽⁰⁾|V|n⁽⁰⁾⟩，　E<sub>n</sub><sup>(2)</sup> = Σ<sub>m≠n</sub> '+fraction('|⟨m⁽⁰⁾|V|n⁽⁰⁾⟩|²','E<sub>n</sub><sup>(0)</sup>−E<sub>m</sub><sup>(0)</sup>'),'取 H=H₀+λV。实际校正分别乘 λ 和 λ²。若相关未扰动能级间隔过小，应采用简并或近简并的处理。'],
 ['教材中的变分法','E<sub>0</sub> ≤ '+fraction('⟨φ|Ĥ|φ⟩','⟨φ|φ⟩'),'选择满足边界条件的试探函数 φ，对参数优化，可得到基态能量上界。']]
};
function textbookIntro(){
 const s=block('课程教材《工程量子力学》');
 s.append(el('p','陈小华、袁定旺、刘智骁编著。化学工业出版社，2024 年 7 月出版。ISBN 9787122441027。'));
 s.append(el('p','教材面向材料、电子和化工等工科专业。全书六章从量子论的提出讲到波函数、算符和自旋，再用势阱、谐振子、隧穿和原子结构建立求解方法，并引入定态微扰与变分法。课程配套案例包括共轭分子吸收、材料光谱分析和纳米尺度限域。'));
 const a=el('a','教材出版信息');a.href='https://aijiaocai.com/textbook/details?textbook_id=9325524';s.append(a);
}
function textbookEquations(i){
 const s=block('关键公式与专题图谱');s.id='textbook-equations';
 for(const [title,equation,desc] of keyTopics[i]){
  const lesson=el('article','','lesson');
  const math=el('div','','formula equation-display');math.innerHTML=equation;
  lesson.append(el('h3',title),math,el('p',desc));
  appendRelatedSlide(lesson,i,title,desc);s.append(lesson);
 }
 if(i===3||i===4)atomicGraph(i);
}
