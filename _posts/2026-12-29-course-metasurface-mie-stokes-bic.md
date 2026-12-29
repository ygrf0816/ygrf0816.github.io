---
layout: post
title: "[课程笔记] 超表面（四）：全介质米氏共振、全斯托克斯成像与连续域束缚态（BIC）"
date: 2026-12-29 12:00:00 +0800
categories: Learning
mathjax: true
type: 课程笔记
tags: [超表面与超材料, 等离激元, 光学设计]
keywords: [米氏共振, 连续域束缚态, 导模共振, 法诺共振, 全斯托克斯成像, 布儒斯特角]
summary: "系统梳理全介质米氏共振超表面（电/磁偶极重叠与惠更斯高透射、耦合米氏完美吸收、二维全介质手性与多极分解），深入拆解 CD 与消光比 ER 评价陷阱、Mie+PB 全斯托克斯成像与玻璃布儒斯特角物理机制，并以光线（Light Line）为主轴详尽讲透导模共振（GMR）、连续域束缚态（BIC/准 BIC）、法诺（Fano）共振与明暗模/临界耦合原理。"
cover: /assets/posts_figs/course-metasurface-mie-bic/fig04_light_line_gmr_bic.png
series: nanophotonics-course
series_order: 8
---

# [课程笔记] 超表面（四）：全介质米氏共振、全斯托克斯成像与连续域束缚态（BIC）

> **一句话概括**：如果说上一讲的 PB 相位靠“原地旋转波片”把相位和尺寸解耦，那么这一讲回到**高折射率介质共振本身**——靠电偶极（ED）与磁偶极（MD）的米氏共振重叠实现低损耗 $0$–$2\pi$ 波前调控与宽带黑体吸收；靠二维多极干涉做出兼具高 CD 与高消光比的平面手性器件；把 Mie 传播相位和 PB 几何相位拧在一起实现单片**全斯托克斯偏振-光谱成像**；最后用一根**光线（Light Line）**把整个纳米光子学课程里的 SPP、波导导模、**导模共振（GMR）**与**连续域束缚态（BIC）**彻底打通成一张完整的物理地图。

> **读前提示**：本篇为《纳米光子学》课程笔记第 8 篇（《超表面》系列第四篇）。
> - §1 的介质米氏共振建立在《[米氏理论（Mie Theory）](/learning/2026/11/17/course-Mie-theory.html)》的矢量球谐与电/磁多极（$a_n, b_n$）基础之上；
> - §4 的 Mie + PB 混合全斯托克斯超透镜直接衔接上一讲《[超表面（三）：PB 几何相位](/learning/2026/12/25/course-metasurface-pb-phase.html)》；
> - §5 的光线（Light Line）与 GMR/BIC 专题直接呼应《[SPPs 笔记](/learning/2026/10/27/course-SPP-plasmonics.html)》§5–§10 的色散曲线与光栅动量匹配。

---

## 基本信息

| 项目 | 内容 |
|---|---|
| **笔记性质** | 课程笔记（专题整理 + 原理拓展），《超表面》系列第四篇 |
| **依据** | 课程 PPT（SOOCHOW UNIVERSITY）第五部分 §V(五) 及二维手性/全斯托克斯成像专题（2026-12-29 整理），并按课程脉络重点拓展 **Light Line / GMR / BIC** 原理精讲 |
| **核心文献** | Cheng *et al.* (*Opt. Lett.* 2014)；Qian *et al.* (*Adv. Opt. Mater.* 2017；*Opt. Lett.* 2018)；Wang *et al.* (*Nanophotonics* 2023)；Arbabi *et al.* (*ACS Photonics* 2018)；Sun *et al.* (*Laser Photonics Rev.* 2022)；Wang & Magnusson (*Appl. Opt.* 1993)；Hsu *et al.* (*Nat. Rev. Mater.* 2016)；Koshelev *et al.* (*Phys. Rev. Lett.* 2018)；Fano (*Phys. Rev.* 1961)；Luk'yanchuk *et al.* (*Nat. Mater.* 2010) |
| **内容主线** | 全介质米氏共振与惠更斯超表面 → 耦合米氏完美吸收器 → 二维全介质手性超表面（CD vs ER 陷阱 + 多极分解） → Mie+PB 全斯托克斯成像与玻璃布儒斯特角 → **光线（Light Line）统领 SPP / GMR / BIC 与法诺（Fano）共振原理** |
| **配套图** | 6 张原创原理与数值图 + 19 张课件原片 |

---

## 目录

1. [基于米氏散射的全介质超表面：电偶极 + 磁偶极 = 惠更斯源](#1-基于米氏散射的全介质超表面电偶极--磁偶极--惠更斯源)
2. [米氏共振的另一面：耦合米氏共振宽带完美吸收器](#2-米氏共振的另一面耦合米氏共振宽带完美吸收器)
3. [二维全介质手性超表面：CD 与消光比 ER 陷阱、多极干涉分解](#3-二维全介质手性超表面cd-与消光比-er-陷阱多极干涉分解)
4. [Mie + PB 融合应用：全斯托克斯偏振成像与玻璃布儒斯特角揭秘](#4-mie--pb-融合应用全斯托克斯偏振成像与玻璃布儒斯特角揭秘)
5. [重点原理深潜：用一根“光线（Light Line）”讲透 GMR、BIC 与法诺共振](#5-重点原理深潜用一根光线light-line讲透-gmrbic-与法诺共振)
6. [公式速查表](#6-公式速查表)
7. [自检题](#7-自检题)
8. [参考文献](#8-参考文献)

---

## 记号约定

| 记号 | 含义 |
|---|---|
| $\mathrm{ED}\;(\mathbf{p}),\;\mathrm{MD}\;(\mathbf{m})$ | 电偶极矩、磁偶极矩（Mie 展开的一阶系数 $a_1, b_1$） |
| $\mathrm{EQ}\;(\hat{Q}^e),\;\mathrm{MQ}\;(\hat{Q}^m)$ | 电四极张量、磁四极张量（Mie 展开的二阶系数 $a_2, b_2$） |
| $\mathrm{CD},\;\mathrm{ER},\;\mathrm{PER}$ | 圆二色性 $$T_{\rm LCP}-T_{\rm RCP}$$、线性消光比 $$T_{\rm LCP}/T_{\rm RCP}$$ 与分贝偏振消光比 $$10\log_{10}(T_{\rm LCP}/T_{\rm RCP})$$ |
| $S_0, S_1, S_2, S_3$ | 斯托克斯（Stokes）四参量，完整刻画任意完全/部分偏振光状态 |
| $$I_{0^\circ}, I_{90^\circ}, I_{45^\circ}, I_{135^\circ}, I_{\rm LCP}, I_{\rm RCP}$$ | 3 组正交偏振基下的 6 个光强测量通道 |
| $\theta_B = \arctan(n_2/n_1)$ | 布儒斯特角（Brewster angle），此处 p 偏振反射率 $R_p = 0$ |
| $\omega = c k_\parallel$ | 自由空间光线（Light Line），区分辐射连续域（上方）与倏逝束缚区（下方） |
| $Q = \omega_0 / \Delta\omega$ | 共振品质因子（Quality factor），表征能量局域与光谱尖锐程度 |
| $\alpha$ | 打破对称保护 BIC 的结构不对称度参数，决定准 BIC 辐射品质因子 $$Q_{\rm rad}\propto \alpha^{-2}$$ |
| $q,\;\epsilon$ | 法诺（Fano）共振的不对称因子与归一化频率失谐 $$\epsilon=(\omega-\omega_0)/(\gamma/2)$$ |

---

## 1. 基于米氏散射的全介质超表面：电偶极 + 磁偶极 = 惠更斯源

上一讲我们用硅纳米光栅实现了 PB 几何相位，但 PB 相位有一个天然门槛：**它只认圆偏振光**（且 LCP 和 RCP 响应相反）。如果我们想用普通线偏振甚至非偏振光，只靠**单层、超薄、无金属损耗**的全介质结构就实现高透射的 $0$–$2\pi$ 相位调控，靠什么？答案就是**全介质米氏共振（All-Dielectric Mie Resonance）**。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_dielectric_intro.jpg" alt="课件原片：基于 Mie 散射的全介质超表面结构材料" />
</div>

*课件原片（p.146）：美国东北大学 Jierong Cheng 等人在 Optics Letters 39(21), 6285 (2014) 提出单层全介质米氏超表面（厚度仅 $\lambda/6$），通过调控电偶极与磁偶极相互作用，无欧姆损耗地覆盖 $0$–$360^\circ$ 相位，且兼容 SOI 半导体工艺、可按尺寸等比例缩放波段*

### 1.1 为什么单个共振扫不满 $2\pi$，电偶极 + 磁偶极重叠却可以？

回想《[米氏理论](/learning/2026/11/17/course-Mie-theory.html)》里的一个根本结论：金属纳米颗粒主要只有**电偶极（ED）**共振（自由电子来回晃动）；而高折射率介质颗粒（如硅，$n\approx 3.5$）内部波长被压缩到 $\lambda_0/n$，当颗粒直径接近介质内半波长（$d \approx \lambda_0/n$）时，颗粒内部不仅能激起直线振荡的**电偶极（ED，$a_1$）**，还能激起环形**位移电流**（$\mathbf{J}_d=\partial\mathbf{D}/\partial t$）——即使硅本身是非磁性材料（$\mu=1$），这个封闭的环形位移电流在麦克斯韦方程里就等价于一只微型通电线圈，按右手螺旋定则生出强烈的**光学磁偶极（MD，$b_1$）**！

一个孤立的偶极子共振（只有 ED 或只有 MD）有两大硬伤：
1. 相位跨越共振峰最多只跳变 **$\pi$**，扫不满 $2\pi$；
2. 偶极子前后对称散射，共振点处后向散射极强，透射率直接砸到接近 $0$（变成一面反射镜）。

把 **ED 和 MD 调到同一个共振频率（$\omega_{\rm ED} = \omega_{\rm MD}$）且辐射阻尼相等（$\gamma_e = \gamma_m = \gamma$）**，奇迹就发生了——这就是著名的**第一 Kerker 条件 / 惠更斯超表面（Huygens' Metasurface）**：

- 向前方向：ED 和 MD 的散射场**同相叠加**；
- 向后方向：由于磁偶极的电场在前后方向反号，ED 和 MD 的后向散射场**严格反相相消**，反射率彻底归零！

用耦合偶极模型可以一行写出它的复透射系数：

$$
t(\omega) = 1 + \frac{i\gamma_e}{\omega_e - \omega - i\gamma_e} + \frac{i\gamma_m}{\omega_m - \omega - i\gamma_m}.
\tag{1.1}
$$

当满足简并重叠条件 $\omega_e = \omega_m = \omega_0$、$\gamma_e = \gamma_m = \gamma$ 时，式 (1.1) 化简为一个模长恒为 1 的纯相移因子：

$$
t(\omega) = \frac{\omega_0 - \omega + i\gamma}{\omega_0 - \omega - i\gamma} = \exp\!\left(i\,2\arctan\frac{\gamma}{\omega_0 - \omega}\right),
\qquad \lvert t(\omega)\rvert^{2} \equiv 1.
\tag{1.2}
$$

随着频率 $\omega$ 扫过 $\omega_0$（或者固定频率、微调硅圆盘尺寸使 $\omega_0$ 扫过工作频率），$\arctan$ 从 $0$ 走到 $\pi$，前面乘一个系数 2，透射相位就**无反射损耗地连续扫满 $0 \to 2\pi$**！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/fig01_mie_kerker_phase.png" alt="图1 全介质米氏共振超表面的惠更斯与 Kerker 原理" />
</div>

*图 1（原创解析计算，按式 1.1）**(a)** ED 与 MD 分离时，各自出现 $T\to 0$ 的反射峰，相位不连续；**(b)** 调节几何尺寸使 ED 与 MD 简并重叠（第一 Kerker 条件），后向散射相消导致 $\lvert t\rvert^2\equiv 1$，单层介质即可连续覆盖完整 $0$–$2\pi$ 相位*

### 1.2 硅椭圆盘阵列：波束偏折与平面聚焦

Cheng 等人（*Opt. Lett.* 2014）把椭圆形硅纳米盘嵌入 $\mathrm{SiO_2}$ 介质中 [Cheng *et al.*, 2014]，固定厚度仅 $\lambda/6$，只需微调椭圆盘的长短轴 $a, b$ 就能把 ED 与 MD 精准推到重叠区，在保持高透射率的同时覆盖 $360^\circ$ 相位。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_si_elliptical_disks.jpg" alt="课件原片：镶嵌在 SiO2 中的椭圆硅片结构与相位透射图谱" />
</div>

*课件原片（p.148）：嵌入 $\mathrm{SiO_2}$ 的硅椭圆盘阵列（$a=300\;\text{nm},\;b=340\;\text{nm}$），图 1(c) 清楚给出低频 $f_1$ 的磁偶极（MD）与高频 $f_2$ 的电偶极（ED）场分布；图 2 展示扫 $(a,b)$ 时 $360^\circ$ 相位全覆盖与高透射窗口*

拿到这张“尺寸 $(a,b) \to$ 相位”查找表后，就像前两讲一样，排成线性梯度就做出**反常偏折器**（7 个椭圆盘组成 $6.3\,\mu\text{m}$ 周期，相邻差 $51.4^\circ$，在 195 THz 实现正入射 $7^\circ$ 偏折），排成双曲轮廓就做出**全介质平面透镜**（$27\times 27$ 单元，$f=45\lambda$，把球面波直接拉平成平面波）。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_beam_deflection.jpg" alt="课件原片：全介质超表面的反常反射与波束偏折" />
</div>

*课件原片（p.149）：7 个不同 $(a,b)$ 尺寸的椭圆硅盘依次提供 $0^\circ, 50^\circ, 100^\circ, 150^\circ, 210^\circ, 260^\circ, 310^\circ$ 相位，正入射实现 $7^\circ$ 无倾角波束偏折*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_flat_lens.jpg" alt="课件原片：全介质超表面的聚焦功能" />
</div>

*课件原片（p.150）：$27\times 27$ 单元、焦距 $45\lambda$ 的全介质米氏平面透镜，图 5(a) 与 (b) 直观对比加装超透镜前后球面波转为准平面波的效果*

---

## 2. 米氏共振的另一面：耦合米氏共振宽带完美吸收器

上一节我们极力压低损耗追求高透射；但如果把米氏共振与**高损耗金属（Cr、Ni 等）的磁/电耦合**结合起来，让输入阻抗精准匹配空气（$Z_{\rm eff}=Z_0 \Rightarrow R\to 0$）并关闭透射（$T\to 0$），就能把光能全部“吃干抹净”——做出超薄、广角、偏振无关的**全可见光宽带完美吸收器**。

### 2.1 Si–Cr 异质纳米柱耦合米氏共振（全可见光平均吸收 97.5%）

苏州大学王钦华团队在 *Advanced Optical Materials*（2017）中提出了 **Cr/Si 异质叠层纳米柱**阵列（周期 $P=250\;\text{nm}$、柱径 $d=160\;\text{nm}$、柱高 $H=67\;\text{nm}$）[Qian *et al.*, 2017]：

- 单纯硅纳米柱只在单个共振点处反射接近 0，离开共振点反射率就大幅反弹（窄带）；
- 在硅柱上方引入高虚部损耗金属 **Cr** 后，Cr 与 Si 两个纳米柱各自的米氏共振强烈耦合，展宽了阻抗匹配窗口，把整个 **400–700 nm 全可见光波段的平均吸收率拉高到 97.5%**；而且因为单元圆对称、局域米氏模式对入射角不敏感，入射角大到 **$70^\circ$** 时平均吸收率仍高达 **93.0%**！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_absorber_si_cr.jpg" alt="课件原片：基于 Mie 散射的 Si-Cr 完美吸收器" />
</div>

*课件原片：Q. Qian, T. Sun, Y. Yan, C. Wang, Adv. Opt. Mater. 5, 1700064 (2017)——Cr/Si 纳米柱耦合米氏共振实现 400–700 nm 平均吸收率 97.5%，$70^\circ$ 大入射角仍保持 93.0%*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_absorber_si_only.jpg" alt="课件原片：单一硅纳米柱的吸收性能对比" />
</div>

*课件原片：对照组——单一硅纳米柱仅在窄共振波长处反射率接近 0，共振外反射率高、无法实现宽带吸收*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_absorber_cr_coupling.jpg" alt="课件原片：铬纳米柱引入实现宽带高吸收及不同金属对比" />
</div>

*课件原片：引入 Cr 纳米柱后与 Si 发生耦合米氏共振实现宽带完美吸收；左下角金属对比清晰揭示原因——Cr、Ti、Ni、Fe 在可见光区具有适中的折射率实部与较大虚部，易满足阻抗匹配，而贵金属 Ag、Au、Cu 反射太强反而不适合做宽带吸波体*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_absorber_si_cr_fab.jpg" alt="课件原片：Si-Cr 完美吸收器的光刻与剥离实验制备" />
</div>

*课件原片：激光干涉光刻制作正胶圆孔阵列（周期 250 nm）→ 镀膜 → 剥离（lift-off）的完整工艺流程与 SEM 形貌*

### 2.2 柔性超表面“黑镍”：双尺寸 Ni 纳米柱耦合米氏共振（97.2%）

为了进一步简化材料种类并兼容柔性基底，同一团队在 *Optics Letters*（2018）提出了**单材料双尺寸镍（Ni）纳米柱堆叠结构**（$h_1=71\;\text{nm}, d_1=106\;\text{nm}$；$h_2=91\;\text{nm}, d_2=202\;\text{nm}$；周期 $P=250\;\text{nm}$）[Qian *et al.*, 2018]：用“小柱子 + 大柱子”的两个不同尺度米氏共振接力覆盖可见光全波段，平均吸收率达到 **97.2%**（$70^\circ$ 入射角仍达 **83.8%**），号称超薄柔性“超表面黑镍”。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_absorber_black_ni.jpg" alt="课件原片：基于 Mie 散射的柔性超表面黑镍" />
</div>

*课件原片：Q. Qian, Y. Yan, C. Wang, Optics Letters 43(6), 1231 (2018)——上下两层不同直径的 Ni 纳米柱耦合米氏共振实现全可见光 97.2% 平均吸收率*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_mie_absorber_black_ni_fab.jpg" alt="课件原片：超表面黑镍双层圆孔阵列的实验制备与 SEM" />
</div>

*课件原片：通过精密调控曝光与显影时间形成“上宽下窄”的双层光刻胶孔洞，一次镀镍剥离即得双尺寸 Ni 纳米柱阵列*

---

## 3. 二维全介质手性超表面：CD 与消光比 ER 陷阱、多极干涉分解

上一讲的 3D 螺旋面手性超表面需要双光子激光直写，很难在 CMOS 芯片上大面积量产。能不能用**纯二维单层全介质（平面硅结构）**，既做出接近 100% 的圆二色性，又保持宽波段和高消光比？

### 3.1 从“Z”型硅狭缝到一阶+二阶复合手性全介质超表面

课件先展示了一种理论上的全介质二维圆二色设计：在 $\mathrm{SiO_2}$ 基底上的硅膜中刻蚀“Z”型手性狭缝阵列，在 **1.49–1.61 μm** 通信波段平均圆二色性超过 **75%**、峰值接近 **100%**、消光比 $$I_{\rm RCP}/I_{\rm LCP}$$ 高达 **345**（对 LCP 像反射镜、对 RCP 像四分之一波片输出线偏振）。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_2d_chiral_z_slot.jpg" alt="课件原片：全介质二维 Z 型狭缝圆偏振二色性器件" />
</div>

*课件原片：刻蚀在硅层中的“Z”型手性狭缝阵列，在 1.49–1.61 μm 实现平均 CD >75%、峰值消光比 345*

2023 年苏州大学王钦华团队在 *Nanophotonics* 上进一步突破“宽带 vs 高 CD/高消光比”的传统权衡 [Wang *et al.*, 2023]，提出基于硅二维平面单元的**一阶手性（平行四边形错位 $\Delta x$）与二阶手性（非对称侧翼缺口 $\Delta w_1, \Delta w_2$）协同耦合**设计，给出了两套最优结构：

- **高消光比型（HER）**：在 **1.39–1.61 μm** 内同时满足 **$\text{PER} > 20\;\text{dB}$（峰值 35 dB）且 $\text{CD} > 0.9$（峰值 0.993）**；
- **超宽带型（UBB）**：在 **1.35–1.72 μm**（370 nm 带宽！）内同时满足 **$\text{PER} > 12\;\text{dB}$（峰值 32 dB）且 $\text{CD} > 0.8$（峰值 0.990）**。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_2d_chiral_nanophotonics_intro.jpg" alt="课件原片：二维全介质宽带高圆二色性手性超表面" />
</div>

*课件原片：R. Wang et al., Nanophotonics 12(21), 4043–4053 (2023)——二维单层非晶硅（a-Si）左手性超表面单元，无复杂三维工艺，透射 LCP、反射 RCP*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_2d_chiral_her_ubb_metrics.jpg" alt="课件原片：HER 与 UBB 两种二维手性超表面的 CD 与 PER 指标" />
</div>

*课件原片：HER（高消光比）与 UBB（超宽带）两套优化结构的透射谱、PER(dB) 与 CD 曲线，右上角明确给出两个核心评价指标的定义*

---

### 3.2 核心评价指标：圆二色性 CD 与消光比 ER / PER —— 为什么绝不能只看其中一个？

读文献和做器件设计时，评价圆偏振手性器件最核心的两个指标就写在上面课件的右上角：

1. **绝对圆二色性（Circular Dichroism, CD）**——看“**能量差值**”：

$$
\mathrm{CD} = T_{\rm LCP} - T_{\rm RCP} \qquad (\text{取值范围 } [-1,\,1],\;\text{或写为百分比}).
\tag{3.1}
$$

（注：有时也用反射率差 $$R_{\rm RCP}-R_{\rm LCP}$$ 或吸收率差 $$A_{\rm LCP}-A_{\rm RCP}$$ 定义；而在分子光谱里常用相对不对称因子 $$g = 2(T_+-T_-)/(T_++T_-)$$，见《超表面（二）》§6.4。在滤光/成像超表面工程中，最常用的是直接反映能量利用率的绝对透射差式 3.1。）

2. **偏振消光比（Extinction Ratio, ER / Polarization Extinction Ratio, PER）**——看“**信噪比 / 纯度比值**”：

$$
\mathrm{ER} = \frac{T_{\rm LCP}}{T_{\rm RCP}},
\qquad
\mathrm{PER\;(\text{dB})} = 10\log_{10}\!\left(\frac{T_{\rm LCP}}{T_{\rm RCP}}\right).
\tag{3.2}
$$

（若选通的是 RCP，分子分母互换，使 $\mathrm{ER}\ge 1$、$\mathrm{PER}\ge 0\;\text{dB}$。）

**那么，如果只用其中一个指标评价器件，会掉进什么大坑？**

- **坑 1：只看消光比 ER / PER（忽略 CD）→ “微弱信号虚高陷阱”**。假设某器件对 LCP 透射率其实惨不忍睹，只有 $$T_{\rm LCP}=0.01$$（99% 的目标光都浪费掉了），但因为恰巧碰上一个共振零点，$$T_{\rm RCP}=10^{-6}$$。算出来线性消光比 $\mathrm{ER} = 10\,000$（$\mathrm{PER} = 40\;\text{dB}$），写进论文摘要看着吓死人！但实际一测，$\mathrm{CD} = 0.01$，能量利用率低到根本没法成像——**高 ER 完全无法保证“通光效率高”**！
- **坑 2：只看圆二色性 CD（忽略 ER / PER）→ “串扰漏光陷阱”**。反过来，假设 $$T_{\rm LCP}=0.95$$、$$T_{\rm RCP}=0.25$$。算出来 $\mathrm{CD} = 0.70$（70%，听起来还不错？），但它的消光比只有 $\mathrm{ER}=3.8$（$\mathrm{PER}=5.8\;\text{dB}$）——意思是正交手性的错误偏振态直接漏过来了四分之一！拿去做全斯托克斯偏振探测或手性分子分辨，串扰大到根本算不准偏振态。

**工程判据**：一块真正能用的圆偏振滤光/手性超表面，**必须同时过两道门槛**：**高 CD（如 $>0.8$–$0.9$，保证能量高效通过）+ 高 PER（如 $>12$–$20\;\text{dB}$，保证极低正交串扰）**。这就是上面 *Nanophotonics* 2023 论文同时把 CD 和 PER 画在双纵轴上联合优化的根本原因。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/fig02_cd_vs_er_trap.png" alt="图2 为什么圆二色器件必须同时考核 CD 与消光比 ER/PER" />
</div>

*图 2（原创定量分析）**(a)** 在 $$(T_{\rm LCP}, T_{\rm RCP})$$ 平面上，CD 等值线是一族平行斜线，PER 等值线是从原点发出的射线——只有同时进入右下角绿色“高 CD + 高 PER”交集区才是真正优秀的器件；**(b)** 陷阱 A、陷阱 B 与 UBB/HER 实测指标的直观对比*

### 3.3 二维手性的物理成因：多极分解与矢量场相干干涉

二维单层硅结构这么薄（仅 350 nm），凭什么能把 1.5 μm 的 LCP 几乎 100% 放过去、同时把 RCP 几乎 100% 挡回来？下面三张课件给出了标准的多极物理分析方法：

1. **一阶与二阶几何手性耦合**：平行四边形错位 $\Delta x$ 产生宽带但不够平坦的一阶手性响应，再叠加侧翼非对称宽度 $\Delta w$ 引入二阶手性共振，两者互补叠加拉平了整个通信波段；
2. **前四阶多极分解（ED + MD + EQ + MQ）**：把结构内部近场电流分解为电偶极 $\mathbf{p}$、磁偶极 $\mathbf{m}$、电四极 $\hat{Q}^e$ 和磁四极 $\hat{Q}^m$，它们在后向（反射方向）的散射电场为：

$$
E_{x}^{\rm sc} \sim \left(p_x - \frac{1}{v_d}m_y + \frac{i k_d}{6}Q_{xz}^{e} - \frac{i k_d}{2 v_d}Q_{yz}^{m}\right) = F_1(p_x) + F_2(m_y) + F_3(Q_{xz}^{e}) + F_4(Q_{yz}^{m}),
\tag{3.3}
$$

$$
E_{y}^{\rm sc} \sim \left(p_y + \frac{1}{v_d}m_x + \frac{i k_d}{6}Q_{yz}^{e} + \frac{i k_d}{2 v_d}Q_{xz}^{m}\right) = F_5(p_y) + F_6(m_x) + F_7(Q_{yz}^{e}) + F_8(Q_{xz}^{m}).
\tag{3.4}
$$

在 LCP 入射时，这四个多极分量的复数矢量（$F_1$–$F_4$ 和 $F_5$–$F_8$）在复平面上首尾相连形成**闭合多边形（矢量和趋近于零）**——即广义 Kerker 相消干涉，后向反射消失、LCP 全透射！而在 RCP 入射时，手性对称破缺改变了各多极间的相对相位，后向散射变成**相长干涉**，RCP 被强烈反射回去！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_2d_chiral_first_second_order.jpg" alt="课件原片：一阶手性与二阶手性的相互作用" />
</div>

*课件原片：一阶手性（$\Delta x$ 平行四边形）与二阶手性（$\Delta w$ 翼宽不对称）的 CD 光谱及协同叠加效果*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_2d_chiral_multipole_equations.jpg" alt="课件原片：手性光场的多极分解方程" />
</div>

*课件原片：手性近场的多极分解——式 (3)(4) 给出 ED ($\mathbf{p}$)、MD ($\mathbf{m}$)、EQ ($\hat{Q}^e$)、MQ ($\hat{Q}^m$) 对后向反射散射场的精确贡献*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_2d_chiral_multipole_interference.jpg" alt="课件原片：LCP 入射下 HER 结构反射场的多极矢量干涉" />
</div>

*课件原片：LCP 入射下 $F_1$–$F_4$（$E_x^{\rm sc}$）与 $F_5$–$F_8$（$E_y^{\rm sc}$）在复平面上的两级相消干涉矢量图——四个多极矢量精确抵消，令后向反射几乎归零*

---

## 4. Mie + PB 融合应用：全斯托克斯偏振成像与玻璃布儒斯特角揭秘

前面我们既有了靠尺寸调相位的 **Mie 传播/共振相位**，又有了靠转角调相位的 **PB 几何相位**。当这两种自由度合体在同一个椭圆/矩形硅纳米柱上时，就能实现**对任意一对正交偏振态独立写入两套完全不同的相位分布**——这就是全介质超表面在高端成像领域的王牌应用：**单片全斯托克斯（Full-Stokes）偏振成像**！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_stokes_acs_photonics_intro.jpg" alt="课件原片：基于全介质超表面的全斯托克斯偏振成像" />
</div>

*课件原片：Arbabi, Kamali, Arbabi & Faraon, ACS Photonics 5(8), 3132–3139 (2018)——传统焦平面分孔径偏振相机（DoFP-PC）靠吸收/反射滤光片，天然有 50% 理论效率天花板；全介质超表面改用**偏振分束 + 聚焦**，直接突破 50% 效率极限*

### 4.1 全斯托克斯成像原理：6 个测量值如何算出 4 个斯托克斯参量？

自然界中一束光的完整偏振态（包括线偏振、圆偏振、椭圆偏振，以及完全偏振、部分偏振和非偏振光），都可以由四个实数构成的**斯托克斯矢量（Stokes Vector）** $\mathbf{S}=(S_0, S_1, S_2, S_3)^{\rm T}$ 唯一确定。

要测齐这 4 个量，标准做法是在 **3 组互为正交的偏振基** 下，分别测出 **6 个光强分量**：
- 水平 / 竖直线偏振基：$$I_{0^\circ},\; I_{90^\circ}$$；
- $+45^\circ$ / $135^\circ$ 对角线偏振基：$$I_{45^\circ},\; I_{135^\circ}$$；
- 左旋 / 右旋圆偏振基：$$I_{\rm LCP},\; I_{\rm RCP}$$（其中 **LCP** = Left-hand Circular Polarization，**RCP** = Right-hand Circular Polarization，注意与局域表面等离激元 LSP 区分）。

四个斯托克斯参量与这六个测量光强的精确关系为：

$$
\begin{aligned}
S_0 &= I_{0^\circ} + I_{90^\circ} = I_{45^\circ} + I_{135^\circ} = I_{\rm RCP} + I_{\rm LCP} &&\text{（总光强）}, \\
S_1 &= I_{0^\circ} - I_{90^\circ} &&\text{（水平 vs 竖直线偏振偏好）}, \\
S_2 &= I_{45^\circ} - I_{135^\circ} &&\text{（}+45^\circ\text{ vs }135^\circ\text{ 对角线偏振偏好）}, \\
S_3 &= I_{\rm RCP} - I_{\rm LCP} &&\text{（右旋 vs 左旋圆偏振偏好）}.
\end{aligned}
\tag{4.1}
$$

（注：$S_3$ 定义为 $$I_{\rm RCP}-I_{\rm LCP}$$ 还是 $$I_{\rm LCP}-I_{\rm RCP}$$ 仅取决于左右旋正负号约定，物理上都表征圆偏振净分量；实验中常取归一化参量 $s_i = S_i / S_0 \in [-1, 1]$，并由此计算**总偏振度**与**线偏振度**：

$$
\mathrm{DoP} = \frac{\sqrt{S_1^{2} + S_2^{2} + S_3^{2}}}{S_0} \le 1,
\qquad
\mathrm{DoLP} = \frac{\sqrt{S_1^{2} + S_2^{2}}}{S_0}.
\tag{4.2}
$$

**超表面是怎么“一口气测齐 6 个通道且突破 50% 效率上限”的？**

传统做法是在每个像元前贴一片吸收式偏振滤光片——测 $I_0$ 时直接把 $90^\circ$ 的光吸收扔掉，理论利用率封顶 50%。而苏州大学团队在 *Laser & Photonics Reviews*（2022）提出的**空间复用全斯托克斯偏振-光谱超透镜（FSPS-SMM）** [Sun *et al.*, 2022] 把超透镜分成 3 组交错分布的稀疏孔径子超透镜（每组 12 个均匀扇区）：

- 第 1 组子超透镜（矩形硅柱，调控 $x/y$ 独立 Mie 传播相位）：同时把 $0^\circ$ 和 $90^\circ$ 光分别聚焦到像面上**相反的两个离轴位置**（一分二，两束光全收下，不浪费！）；
- 第 2 组子超透镜（旋转 $45^\circ$ 的矩形硅柱）：同时把 $45^\circ$ 和 $135^\circ$ 光聚焦到另外两个离轴位置；
- 第 3 组子超透镜（硅柱结合 Mie 相位 + PB 几何相位）：同时把 LCP 和 RCP 聚焦到最后两个离轴位置；
- 再加上超透镜固有的轴向/横向色散效应，一次单帧快照（snapshot）就在探测器上同时拍出 **6 个偏振态 × 多波长（1400–1700 nm）** 的全斯托克斯偏振-光谱图像！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_stokes_fsps_smm_arch.jpg" alt="课件原片：空间复用的超透镜全斯托克斯偏振-光谱成像 FSPS-SMM" />
</div>

*课件原片：T. Sun, J. Hu, X. Zhu, F. Xu & C. Wang, Laser & Photonics Reviews 16, 2100650 (2022)——空间复用稀疏孔径全介质超透镜（FSPS-SMM），三组子超透镜（各含 12 个扇区）分别同步分束聚焦 $0^\circ/90^\circ$、$45^\circ/135^\circ$ 与 $\mathrm{RCP}/\mathrm{LCP}$ 三对正交态，兼顾高分辨率、高效率与光谱成像*

---

### 4.2 玻璃块全斯托克斯成像中 $\lvert S_1\rvert$ 为何异常明亮（$I_0 \gg I_{90}$）？—— 布儒斯特角效应

看下面这张实验图（FSPS-SMM Fig. 8）：成像目标是左侧一块**熔石英玻璃块（fused silica block）**、右侧一把**金属钢尺（steel ruler）**，在 1400、1550、1700 nm 三个近红外波长下分别重建出 $$\lvert S_0\rvert,\;\lvert S_1\rvert,\;\lvert S_2\rvert,\;\lvert S_3\rvert$$ 四幅图。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/slide_stokes_glass_ruler_exp.jpg" alt="课件原片：熔石英玻璃块与钢尺的全斯托克斯实验成像" />
</div>

*课件原片（FSPS-SMM Fig. 8）：熔石英玻璃块（左）与钢尺（右）在 1400、1550、1700 nm 的全斯托克斯实验图。观察 $\lvert S_0\rvert$ 与 $\lvert S_1\rvert$ 的显著反差：在总光强 $\lvert S_0\rvert$ 里玻璃与金属都亮、边缘不清；但在 $\lvert S_1\rvert$ 图里，**右侧金属钢尺几乎变暗，左侧玻璃块却异常明亮（$\lvert S_1\rvert$ 峰值高达 0.60–0.64）**，轮廓瞬间凸显*

**背后的物理原因，正是经典电动力学里的布儒斯特角（Brewster Angle）！**

当非偏振光（含等量 s 偏振和 p 偏振）以斜入射角 $\theta_i$ 照射到光滑介质表面（如空气 $n_1=1 \to$ 熔石英玻璃 $n_2\approx 1.444$ @ 1550 nm）时，由菲涅尔公式，s 偏振（电场垂直入射面）与 p 偏振（电场平行入射面）的反射率分别为：

$$
R_s = \left\lvert\frac{n_1\cos\theta_i - n_2\cos\theta_t}{n_1\cos\theta_i + n_2\cos\theta_t}\right\rvert^{2},
\qquad
R_p = \left\lvert\frac{n_2\cos\theta_i - n_1\cos\theta_t}{n_2\cos\theta_i + n_1\cos\theta_t}\right\rvert^{2}.
\tag{4.3}
$$

当入射角等于**布儒斯特角**

$$
\theta_B = \arctan\!\left(\frac{n_2}{n_1}\right) \approx \arctan(1.444) \approx 55.3^\circ
\tag{4.4}
$$

时，折射光线与反射光线恰好垂直（$\theta_i + \theta_t = 90^\circ$），介质内感生电偶极子的振动方向正好指着反射光方向——而电偶极子沿自身轴向**零辐射**！于是 **p 偏振反射率严格归零（$R_p = 0$）**，反射回相机的光变成了 **100% 纯 s 偏振光**！

哪怕实验中斜入射角并非严丝合缝等于 $55.3^\circ$，只要处在 $40^\circ$–$70^\circ$ 的宽阔布儒斯特角邻域内，玻璃表面都有 $R_s \gg R_p$。如果入射面恰好与探测器的 $0^\circ / 90^\circ$ 轴对齐，就会出现：

- 反射光几乎全落进 $I_{0^\circ}$（对应 s 偏振）通道，$I_{90^\circ}$（对应 p 偏振）通道几乎为零，即 **$I_{0^\circ} \gg I_{90^\circ}$**；
- 代入斯托克斯公式 (4.1)，玻璃块的线偏振度

$$
\frac{\lvert S_1\rvert}{S_0} = \frac{\lvert I_{0^\circ} - I_{90^\circ}\rvert}{I_{0^\circ} + I_{90^\circ}} = \frac{R_s - R_p}{R_s + R_p} \;\longrightarrow\; \text{极大值（甚至接近 }100\%\text{）}！
\tag{4.5}
$$

反观右侧的**金属钢尺**：金属复折射率极大且表面存在拉丝粗糙漫反射，金属不存在真正的布儒斯特零反射角（$R_s$ 与 $R_p$ 都很高且相差不大），反射光退偏严重，因此钢尺在 $\lvert S_0\rvert$ 里很亮，但在 $\lvert S_1\rvert$ 里却暗淡得多！**这就是偏振成像的核心威力**：仅看普通亮度图 $\lvert S_0\rvert$ 分不清透明玻璃和金属反光，看一眼 $\lvert S_1\rvert$ 就把光滑介质目标从金属背景里一刀抠了出来（同理广泛应用于自动驾驶识别路面水洼、去除玻璃眩光、遥感识别伪装目标）。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/fig03_stokes_and_brewster.png" alt="图3 全斯托克斯偏振成像公式与玻璃布儒斯特角物理根源" />
</div>

*图 3（原创绘制）**(a)** 全斯托克斯 3 组正交基（6 通道）计算 $S_0$–$S_3$ 的流程与超表面突破 50% 效率上限的原理；**(b)** 熔石英玻璃（$n=1.444$ @ 1550 nm）按式 (4.3) 精确计算的菲涅尔反射率 $R_s, R_p$ 及线偏振度 $\lvert S_1\rvert/S_0$，在布儒斯特角 $\theta_B=55.3^\circ$ 处 $R_p=0$、$\lvert S_1\rvert/S_0 \to 100\%$*

---

## 5. 重点原理深潜：用一根“光线（Light Line）”讲透 GMR、BIC 与法诺共振

前面四讲里，我们反复遇到一个让人既爱又恨的物理量——**品质因子 $Q = \omega_0 / \Delta\omega$**。普通金属等离激元共振 $Q$ 只有 $5$–$20$，全介质米氏偶极共振 $Q$ 也就几十。但做超灵敏生物传感、窄带滤光片、低阈值纳米激光、非线性谐波增强时，我们想要的是 **$Q = 10^3 \sim 10^6$ 的针状超高 $Q$ 共振**！

怎么把光牢牢“关”在一层只有几百纳米厚的开放平板里不让它跑出去？这就引出了当今纳米光子学最核心的两大高 $Q$ 机制——**导模共振（GMR, Guided-Mode Resonance）**与**连续域束缚态（BIC, Bound States in the Continuum）**。

别被名字吓到——只要画出一张**光线（Light Line）图**，把之前学过的 SPP、波导导模、GMR、BIC 全放进同一个坐标系，初学者也能一眼看穿它们的全部身世与区别！

### 5.1 先复习那根决定生死的斜线：光线（Light Line）

在《[SPPs 笔记](/learning/2026/10/27/course-SPP-plasmonics.html)》§5–§8 我们其实已经见过这根线了，现在把坐标轴和物理含义彻底钉死：

- **横轴**：平行于结构界面的**面内波矢 $k_\parallel$**（一维周期结构就是 $k_x$）；
- **纵轴**：光的**角频率 $\omega$**（等价于频率 $f=\omega/2\pi$ 或能量 $\hbar\omega$，与波长成反比 $\omega = 2\pi c/\lambda$）。

在自由空间（空气）里，由 $\lambda = c/f$ 得到总波矢大小 $k_0 = \omega/c$。把三维波矢拆成**面内分量 $k_\parallel$** 和**垂直界面分量 $k_z$**，毕达哥拉斯定理给出：

$$
k_z = \sqrt{k_0^{2} - k_\parallel^{2}} = \sqrt{\left(\frac{\omega}{c}\right)^{2} - k_\parallel^{2}}.
\tag{5.1}
$$

令 $k_z = 0$，就画出那条从原点出发、斜率为 $c$ 的分界直线（如果采用归一化坐标 $\omega\Lambda/2\pi c$ vs $k_\parallel\Lambda/2\pi$，它就是一条标准的 **$y = x$ 斜线**）：

$$
\boxed{\;\omega = c\,k_\parallel\;} \qquad \text{（自由空间光线，Light Line）}.
\tag{5.2}
$$

**这根 $y=x$ 的斜线，把整个 $\omega$–$k_\parallel$ 平面劈成了物理命运截然相反的两个世界：**

| 区域 | 条件 | 垂直波矢 $k_z$ | 物理命运 | 代表模式 |
|---|---|---|---|---|
| **光线之下**（倏逝束缚区） | $\omega < c k_\parallel$（即 $k_\parallel > k_0$） | **纯虚数** $k_z = i\kappa$ | 垂直方向按 $e^{-\kappa\lvert z\rvert}$ 指数衰减，**绝对无法向空气辐射**，能量被死锁在界面/波导内 | **SPP**（金属/介质界面）、**平板波导导模**（高折射率全内反射） |
| **光线之上**（辐射连续域） | $\omega > c k_\parallel$（即 $k_\parallel < k_0$） | **实数** | 垂直方向按 $e^{\pm i k_z z}$ 自由传播，**原则上可以自由向外辐射逃逸**，也能被外部入射平面波直接激发 | 自由空间辐射波、**GMR（漏模）**、**BIC（辐射区里的奇点！）** |

顺便回答一个课上常提的细节：**为什么 SPP 曲线在光线之下先紧贴光线上升、后来弯平趋近 $\omega_p/\sqrt{1+\varepsilon_d}$，而且必须有金属（$\varepsilon_1 < 0$）参与？** 因为界面两侧都要求倏逝衰减，边界条件 $\varepsilon_1/k_{z1} + \varepsilon_2/k_{z2} = 0$ 硬性要求一侧介电常数为负（金属）、一侧为正（介质），且满足 $\lvert\varepsilon_1\rvert > \varepsilon_2$——这就锁定了 SPP 的波矢 $\beta$ 永远大于 $k_0$，整条色散曲线永远匍匐在光线下方，必须靠棱镜或光栅补动量才能激发。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/fig04_light_line_gmr_bic.png" alt="图4 用光线（Light Line）一图打通 SPP、导模共振 GMR 与连续域束缚态 BIC" />
</div>

*图 4（原创物理全景图）**(a)** 归一化 $\omega$–$k_\parallel$ 色散图：虚黑斜线即光线（Light Line，$\omega=ck_\parallel$）；下方蓝色区是纯倏逝束缚态（紫线 SPP、绿线平板波导导模）；给波导加周期光栅后，倒格矢折叠（橙色虚箭头）把导模“搬进”上方红色辐射连续域形成**红线 GMR 漏模**；而红线上的空心圆点就是身处辐射连续域却拒绝辐射的 **BIC 奇点**！**(b)** 三类模式的束缚/辐射机制速查*

---

### 5.2 导模共振（GMR）：把“关在波导里的光”故意撬开一条缝放出去

先看一块光滑的**高折射率介质平板波导**（比如石英上的硅薄膜，没有刻任何图案）。靠上下界面的全内反射，光在平板里左右传播，它的色散曲线（图 4a 绿线）稳稳落在**光线下方**——这是一个**真正的束缚导模**：外面的自由空间光打进来激发不了它，它自己也绝对漏不出去。

现在，我们在平板表面**周期性地刻出一排光栅（周期 $\Lambda$）**！周期结构给光带来了离散的动量“搬运工”——倒格矢 $m\cdot\frac{2\pi}{\Lambda}$（$m=\pm 1, \pm 2, \dots$）。按布洛赫定理（能带折叠）：

$$
k_{\parallel,\text{折叠}} = k_{\parallel,\text{导模}} - m\frac{2\pi}{\Lambda}.
\tag{5.3}
$$

**看图 4a 里那根橙色虚箭头！** 原本在光线下面安分守己的绿线导模（比如 $k_\parallel \approx 2\pi/\Lambda$），减掉一个倒格矢 $2\pi/\Lambda$ 之后，被硬生生平移到了 $k_\parallel \approx 0$ 附近——**直接搬进了光线上方的“辐射连续域”（红线）**！

一旦进了辐射连续域，它的身份立刻反转：
1. **大门双向敞开**：外部正入射或斜入射的自由空间光，只要波长和角度恰好撞上这条折叠后的色散曲线，就能通过光栅衍射耦合成波导导模（激发）；
2. **变成“漏模（Leaky Mode）”**：被激发进波导的光在传播途中又不断被光栅衍射回自由空间（向外辐射泄漏）；
3. **法诺（Fano）干涉出尖峰/尖谷**：泄漏出来的窄带共振光与平板直接透/反射的宽带背景光发生相干干涉，在反射谱上飙出接近 100% 的极窄反射峰、在透射谱上砸出接近 0% 的极窄透射谷——这就是 **GMR（导模共振）** [Wang & Magnusson, 1993]！

> **物理直觉总结**：导模共振（GMR）的本质，是周期光栅通过布洛赫折叠把光线下方原本被全反射“锁死”在波导里的导模搬到了光线上方的辐射连续域，使它既能在特定波长与角度下被外部入射光高效激发，又会沿着光栅衍射通道向外泄漏，并与直接透反射背景干涉形成尖锐峰谷。光栅调制越浅（微扰越弱），泄漏越慢，GMR 的 $Q$ 值就越高。

---

### 5.3 连续域束缚态（BIC）：身处“辐射区”，却像奇点一样把自己锁死了！

如果说 GMR 是“把光线下面关着的光放出来”，那 **BIC（Bound States in the Continuum，连续域束缚态）** 就是物理世界里最迷人的反直觉奇观：**它明明就坐在光线上方的“辐射连续域”里（动量完全允许它向远场自由逃跑），却因为某种完美的对称性或干涉相消，向外辐射的通道被彻底焊死，辐射损耗 $\gamma_{\rm rad} = 0$，品质因子 $Q \to \infty$！** [Hsu *et al.*, 2016]

用大白话打个比方：
- **光线下面（SPP / 普通导模）**：房间压根没有门（动量不匹配），人出不去；
- **普通 GMR（漏模）**：房间开了门（在辐射连续域内），人正往外跑，门越大跑得越快（$Q$ 越低）；
- **理想 BIC**：房间明明在辐射区、门是画在墙上的，但因为**对称性互斥**或**两股人流在门口精准相撞抵消**，结果谁也出不去、外面的人也进不来！

纳米光子学里最常见的 BIC 有两大类：

#### 1. 对称保护 BIC（Symmetry-Protected BIC，位于 $\Gamma$ 点 $k_\parallel = 0$）
最容易理解、超表面里用得最多的一类！想象一个具有面内 $C_2$（旋转 $180^\circ$ 不变）对称性的周期硅纳米棒对阵列（见图 5b 插图）：
- 正入射的自由空间平面波，它的电场在单个周期内是**偶对称**的（左右两根棒感受到的电场箭头方向**相同**）；
- 但双棒结构支持一个**反对称暗模**——两根棒里的电偶极矩大小相等、方向**严格相反**（一上一下，$\mathbf{p}_1 + \mathbf{p}_2 = 0$）。
- **结果**：在垂直辐射方向（$\Gamma$ 点，$k_\parallel=0$），左棒和右棒辐射出去的远场电磁波**振幅完全相等、相位相差 $\pi$，精准相消为零**！同时按互易原理，垂直入射的平面波也完全激发不了这个反对称模式。
- 这就是 **对称保护 BIC**：能量被锁死在结构里，辐射速率 $\gamma_{\rm rad} = 0$，$Q_{\rm rad} = \infty$！

#### 2. 偶然 BIC / Friedrich–Wintgen BIC（可出现在非 $\Gamma$ 点 $k_\parallel \neq 0$）
即使不靠 $\Gamma$ 点的几何对称保护，当结构参数（如厚度、占空比）或入射波矢 $k_\parallel$ 调到某个恰好“凑巧”的离散点时，同一个模式向远场辐射的不同多极通道（或两个强耦合共振模式通过同一辐射通道）恰好发生**完全相消干涉**，辐射损耗也会瞬间掉到零，冒出一个孤立的 **偶然 BIC（Accidental / Fabry–Pérot / Friedrich–Wintgen BIC）**（见图 4a 蓝圈）。

---

### 5.4 从“看不见的奇点”到“针状超高 $Q$ 准 BIC”：打破对称性！

理解 BIC 时有一个非常容易混淆的核心物理事实：

> **关键物理事实**：在**严格的理想 BIC 点**（结构完全对称，不对称度 $\alpha=0$），它与外部自由空间是**完全解耦**的！也就是说，如果你用垂直入射光去测它的透射/反射光谱，**在理想 BIC 点你根本看不到任何共振谷或共振峰——那个共振的线宽已经收缩成 $0$，在光谱上彻底“消失不见”了！**（这就是图 5a 中间那条平直虚线上的白色空心奇点。）

**那我们怎么把锁在 BIC 里的超高 $Q$ 能量用起来？——微微打破它的对称性！**

2018 年 Yuri Kivshar 团队（第一作者 Kirill Koshelev）在 *Physical Review Letters* 发表了划时代论文 [Koshelev *et al.*, 2018]：给原本对称的双硅棒加上一个微小的倾角 $\theta$（或者在对称圆盘上切一个小缺口、挖一个偏心孔），定义无量纲不对称度 $\alpha$（例如倾角双棒 $\alpha = \sin\theta$）：

1. 两根棒里的反平行偶极子不再严格抵消，沿着垂直方向漏出一个微弱的**净偶极矩 $p_{\rm net} \propto \alpha$**；
2. 偶极子的远场辐射功率正比于净偶极矩的平方，即辐射损耗率 $\gamma_{\rm rad} \propto \lvert p_{\rm net}\rvert^{2} \propto \alpha^{2}$；
3. 品质因子 $Q_{\rm rad} = \omega_0 / (2\gamma_{\rm rad})$，于是直接推出全介质超表面最著名的**准 BIC（Quasi-BIC）普适平方反比律**：

$$
\boxed{\;Q_{\rm rad} = \frac{Q_0}{\alpha^{2}} \;\propto\; \alpha^{-2}.\;}
\tag{5.4}
$$

**看图 5 的魔力**：
- 当 $\alpha = 0$：理想 BIC，$Q_{\rm rad}=\infty$，光谱上一马平川（暗态奇点）；
- 当 $\alpha$ 微微打开一点（比如 $\alpha=0.08$）：辐射通道刚撬开一条极细的缝，那个隐藏的奇点瞬间在光谱上**现身为一个如针尖般锐利的法诺（Fano）透射谷/反射峰（Quasi-BIC）**，局域电磁场增强几十上百倍，而且只需改变几何倾角 $\alpha$ 就能随心所欲地“按需定制”$Q$ 值！
- **工程上限提醒**：现实器件总存在材料微弱吸收、侧壁粗糙度散射和有限阵列尺寸损耗（合称非辐射损耗 $Q_{\rm loss}$），实际测得的总品质因子服从并联公式：

$$
\frac{1}{Q_{\rm tot}} = \frac{1}{Q_{\rm rad}(\alpha)} + \frac{1}{Q_{\rm loss}}.
\tag{5.5}
$$

所以 $\alpha$ 并不是越小越好——当 $\alpha$ 小到 $Q_{\rm rad} \gg Q_{\rm loss}$ 时，总 $Q$ 值会被加工粗糙度锁死在平台 $Q_{\rm loss}$ 上，反而因为耦合太弱导致共振谷调制深度变浅（欠耦合）。实际设计通常取 $Q_{\rm rad} \approx Q_{\rm loss}$（临界耦合附近）以兼顾高 $Q$ 与深调制。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/fig05_bic_symmetry_breaking.png" alt="图5 对称保护 BIC 到超高 Q 准 BIC 的光谱演化与普适标度律" />
</div>

*图 5（原创解析计算）**(a)** 随结构不对称度 $\alpha$ 从 $0$ 增大到 $0.30$，光谱从“线宽为零的消失奇点（理想 BIC）”演化为“针状超高 $Q$ 准 BIC 法诺谷”再展宽为普通共振；**(b)** 普适标度律 $$Q_{\rm rad}\propto \alpha^{-2}$$（蓝实线）与受加工/材料损耗限制的实际总 $Q_{\rm tot}$（红虚线），插图为经典倾角双硅棒对称破缺机制*

### 5.5 延伸补课：法诺（Fano）共振、明暗模干涉与品质因子 / 临界耦合

前面讲 GMR 和准 BIC 时反复提到一个高频词——**法诺（Fano）共振**（以及“明模 / 暗模”“临界耦合”）。这几个概念几乎横扫了所有微纳光子学和超表面论文，这里一并用大白话 + 数学公式彻底讲透。

#### 1. 法诺（Fano）共振：为什么线型一定是“一边尖峰、一边深谷”？

传统的光学共振（比如孤立纳米颗粒的 LSP 或单个法珀腔透射峰）长着一张**左右对称的“钟形”脸**——这就是**洛伦兹（Lorentzian）线型**，它的物理本质是**只有一条共振通道自己在响**。

而 **法诺共振** [Fano, 1961；Luk'yanchuk *et al.*, 2010] 的大白话本质只有一句话：**有两条路同时往出射端送光，一条是“宽带大马路”（连续态 / 明模背景），一条是“窄带小胡同”（离散态 / 暗模 / GMR / 准 BIC），两路光在出口汇合干涉！**

为什么这两路光一干涉，就会必然长出“一边高耸尖峰、紧挨着另一边砸到底的深谷”这种极度不对称的怪模样？秘密全在**相位翻转 $\pi$** 上：

- **通道 1（宽带连续态，例如平板直接透反射或宽带电偶极明模）**：在窄共振频率 $\omega_0$ 附近，它的振幅和相位几乎纹丝不动；
- **通道 2（窄带离散态，例如 GMR 漏模或准 BIC）**：任何一个谐振子在频率跨过自身共振点 $\omega_0$ 时，相位都会在极窄的线宽 $\gamma$ 内**剧烈跳变整整 $\pi$（$180^\circ$）**！
- **结果**：假设在 $\omega_0$ 稍高的一侧，通道 2 和通道 1 恰好**同相** → 两者相长叠加，飙出一个锐利的**尖峰**；刚迈过 $\omega_0$ 来到稍低的一侧，通道 2 的相位突然翻了 $180^\circ$，立刻变成与通道 1 **反相** → 两者相消抵消，直接砸出一个深不见底的**零点深谷**！

1961 年意大利物理学家 Ugo Fano 写下了刻画这一现象的普适数学公式：

$$
\sigma(\epsilon) = \frac{(q + \epsilon)^{2}}{1 + \epsilon^{2}},
\qquad
\epsilon = \frac{\omega - \omega_0}{\gamma / 2},
\tag{5.6}
$$

其中 $\epsilon$ 是以半高宽 $\gamma$ 归一化的频率失谐，**$q$ 称为法诺非对称因子（Fano asymmetry parameter）**，物理意义是“离散共振通道与连续背景通道的激发振幅之比”。看懂 $q$ 的三种极限，所有光学共振谱就全统一了：

- **$q \to \infty$**（只有离散共振、没有连续背景）：归一化后退化为 $1/(1+\epsilon^2)$ —— **标准对称洛伦兹峰**；
- **$q = 0$**（连续背景主导，离散态只负责反向砸坑）：退化为 $\epsilon^2/(1+\epsilon^2)$ —— **标准对称反共振谷**（如高透射背景上的纯透射谷，或等离激元中的电磁感应透明 EIT 窗口）；
- **有限非零 $q$（如 $q \sim 0.5$–$3$）**：在 $\epsilon = -q$ 处出现严格零点（相消谷），在 $\epsilon = 1/q$ 处出现极大值（相长峰）—— **典型不对称法诺共振**！它的上升沿/下降沿比同线宽的洛伦兹峰**陡峭得多**，所以环境折射率哪怕变化 $10^{-4}$，固定波长处的透射率就会剧烈跳变，是超高灵敏生物传感与低功耗光开关的最爱。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-mie-bic/fig06_fano_resonance_principle.png" alt="图6 法诺（Fano）共振的线型演化规律与两通道相干干涉物理图像" />
</div>

*图 6（原创解析绘制）**(a)** 按式 (5.6) 归一化的法诺谱线随非对称因子 $q$ 的演化：从对称洛伦兹峰（$q\to\infty$）到典型左谷右峰不对称法诺（$q=1$）再到对称反共振谷（$q=0$）；**(b)** 两通道相干干涉的物理图像——离散窄态跨过 $\omega_0$ 时翻转 $\pi$ 相位，导致两侧必然一长一消*

#### 2. 明模（Bright Mode）与暗模（Dark Mode）

法诺共振的“宽通道 + 窄通道”在超表面里常表现为**明暗模耦合**：

- **明模（Bright / Superradiant Mode）**：具有较大的净电偶极矩，直接被入射平面波高效激发；按互易原理，好进就好出，辐射损耗 $\gamma_{\rm rad}$ 很大，因此光谱很宽、$Q$ 值低（充当法诺里的宽带通道）；
- **暗模（Dark / Subradiant Mode）**：由于对称性或高阶多极构型（如反平行双棒、电四极、磁偶极、理想 BIC），净偶极矩为零或极小，入射光几乎直接激不活，但一旦激发就很难辐射出去，辐射损耗极低、$Q$ 值极高（充当法诺里的窄带通道）。

在实际器件里，要激发暗模通常靠两种手段：**要么放一个明模在旁边近场耦合“传功”**（比如金属多聚体 Fano 体系），**要么直接微微打破暗模自身的几何对称性**（也就是 §5.4 讲的准 BIC，让暗模自己渗出一丝丝明模成分）。

#### 3. 品质因子 $Q$ 与三种耦合状态（过耦合 / 临界耦合 / 欠耦合）

前面式 (5.5) 把总品质因子拆成辐射损耗 $$Q_{\rm rad}$$ 和非辐射吸收/散射损耗 $$Q_{\rm loss}$$ 的并联。理解“共振为什么有时深、有时浅”，只需记住能量视角下的 $Q$ 定义：

$$
Q = \frac{\omega_0}{\Delta\omega} = \frac{\lambda_0}{\Delta\lambda} = \omega_0\,\frac{\text{腔内储存的电磁能量}}{\text{单位时间损耗的功率}}.
\tag{5.7}
$$

直观上，$Q$ 大致等于**光在微纳共振器里来回振荡多少个光学周期才衰减完**（$Q=1000$ 意味着光被困在纳米柱里原地“绕了约 160 圈”才跑出去，因此局域电场强度被大幅放大！）。

当损耗不可忽略时，决定共振谷深浅（或完美吸收率）的是**辐射速率 $\gamma_{\rm rad}$ 与非辐射损耗速率 $\gamma_{\rm loss}$ 的比值**（等价于 $Q_{\rm loss}/Q_{\rm rad}$）：

| 耦合状态 | 条件 | 物理图像与光谱表现 |
|---|---|---|
| **过耦合（Over-coupled）** | $\gamma_{\rm rad} > \gamma_{\rm loss}$（$$Q_{\rm rad} < Q_{\rm loss}$$） | 辐射门开得比内部吸收大；相移可扫满 $2\pi$，但 $Q$ 值不高（线宽较宽） |
| **临界耦合（Critically coupled）** | $\gamma_{\rm rad} = \gamma_{\rm loss}$（$$Q_{\rm rad} = Q_{\rm loss}$$） | **进来的能量与内部消耗的能量完美平衡**，单端口反射直接归零（**完美吸收**），准 BIC 传感/调制对比度达到最佳折中 |
| **欠耦合（Under-coupled）** | $\gamma_{\rm rad} < \gamma_{\rm loss}$（$$Q_{\rm rad} > Q_{\rm loss}$$） | 辐射门开得太小（如准 BIC 的 $\alpha$ 过小），光还没来得及充分耦合进去就被粗糙度/吸收耗散掉，光谱上的共振谷**急剧变浅甚至淹没在噪声里** |

这也就彻底解释了 §5.4 的工程忠告：做准 BIC 器件时，并不是把不对称度 $\alpha$ 做得越小越好，必须让 $$Q_{\rm rad}(\alpha)$$ 与工艺所能达到的 $$Q_{\rm loss}$$ 处于同一量级（临界耦合附近），才能同时收获极窄线宽与高信噪比！

### 5.6 一张表彻底分清：SPP、Mie 共振、GMR 与 BIC / Quasi-BIC

| 机制 | 在 Light Line 的位置 | 典型材料与结构 | 典型 $Q$ 值 | 为什么能局域 / 为什么会共振 | 代表应用 |
|---|---|---|---|---|---|
| **SPP** | **光线之下**（纯束缚） | 金属/介质界面（需棱镜/光栅激发） | $10$–$10^2$（受金属欧姆损耗限制） | 负介电常数界面倏逝波，动量大于 $k_0$ | SPR 传感、亚波长光刻 |
| **局域米氏共振（Mie）** | 局域单粒子 / 亚波长阵列 | 高折射率介质柱/球（Si、$\mathrm{TiO_2}$） | $10$–$10^2$ | 颗粒内位移电流激起 ED + MD（Kerker 重叠可高透射） | 惠更斯超透镜、结构色、完美吸收 |
| **导模共振（GMR）** | **光线之上**（周期折叠漏模） | 平板波导 + 浅周期光栅 | $10^2$–$10^4$ | 周期倒格矢把光线下的导模搬进辐射连续域，泄漏光与背景法诺干涉 | 窄带滤光片、折射率传感器 |
| **理想 BIC** | **光线之上**（辐射连续域内的奇点） | 对称周期介质超表面（如 $C_2$ 双棒、光子晶体板） | $\infty$（理想无损） | 虽在辐射区，但因对称正交或干涉相消彻底堵死辐射出口（光谱不可见） | 拓扑涡旋偏振奇点、理论基准 |
| **准 BIC（Quasi-BIC）** | **光线之上**（微破对称的弱漏模） | 微微打破对称（倾角 $\theta$/缺口）的介质阵列 | $10^2$–$10^5$（可控 $$Q\propto \alpha^{-2}$$） | 轻微对称破缺打开极窄辐射缝，释放出超高 $Q$ 尖锐法诺共振与强场增强 | 手性传感、超窄带滤光、低阈值纳米激光、非线性倍频 |

---

## 6. 公式速查表

| # | 公式 | 名称与物理意义 | 出处 |
|---|---|---|---|
| 1 | $$t(\omega)=1+\dfrac{i\gamma_e}{\omega_e-\omega-i\gamma_e}+\dfrac{i\gamma_m}{\omega_m-\omega-i\gamma_m}$$ | 电/磁偶极耦合透射模型（简并时 $\lvert t\rvert^2\equiv 1$ 且相位扫 $0$–$2\pi$） | (1.1)–(1.2) |
| 2 | $$\mathrm{CD}=T_{\rm LCP}-T_{\rm RCP},\quad \mathrm{PER}=10\log_{10}(T_{\rm LCP}/T_{\rm RCP})$$ | 圆二色性与偏振消光比（必须双指标联合考核） | (3.1)–(3.2) |
| 3 | $$E_x^{\rm sc}\sim p_x-\dfrac{1}{v_d}m_y+\dfrac{i k_d}{6}Q_{xz}^{e}-\dfrac{i k_d}{2 v_d}Q_{yz}^{m}$$ | 前四阶多极（ED/MD/EQ/MQ）后向散射场分解 | (3.3)–(3.4) |
| 4 | $$S_0=I_{0^\circ}+I_{90^\circ},\;S_1=I_{0^\circ}-I_{90^\circ},\;S_2=I_{45^\circ}-I_{135^\circ},\;S_3=I_{\rm RCP}-I_{\rm LCP}$$ | **全斯托克斯四参量（6 通道正交基测量）** | (4.1) |
| 5 | $$\theta_B=\arctan(n_2/n_1),\quad \lvert S_1\rvert/S_0=(R_s-R_p)/(R_s+R_p)$$ | 布儒斯特角与玻璃反射光线偏振度（$\theta_B$ 处 $R_p=0$） | (4.4)–(4.5) |
| 6 | $$k_z=\sqrt{(\omega/c)^{2}-k_\parallel^{2}},\quad \omega=c k_\parallel$$ | **自由空间光线（Light Line）**：上为辐射连续域，下为倏逝束缚区 | (5.1)–(5.2) |
| 7 | $$k_{\parallel,\text{折叠}}=k_{\parallel,\text{导模}}-m\dfrac{2\pi}{\Lambda}$$ | 周期光栅倒格矢折叠（GMR 形成条件） | (5.3) |
| 8 | $$Q_{\rm rad}=Q_0/\alpha^{2},\quad Q_{\rm tot}^{-1}=Q_{\rm rad}^{-1}+Q_{\rm loss}^{-1}$$ | **对称破缺准 BIC 普适平方反比律与实际总 $Q$** | (5.4)–(5.5) |
| 9 | $$\sigma(\epsilon)=\dfrac{(q+\epsilon)^{2}}{1+\epsilon^{2}},\quad \epsilon=\dfrac{\omega-\omega_0}{\gamma/2}$$ | **法诺（Fano）共振普适线型公式**（$q$ 控对称度） | (5.6) |
| 10 | $$Q=\dfrac{\omega_0}{\Delta\omega}=\dfrac{\lambda_0}{\Delta\lambda},\quad Q_{\rm rad}=Q_{\rm loss}\;(\text{临界耦合})$$ | 品质因子定义与临界耦合条件 | (5.7) |

---

## 7. 自检题

**1. 全介质米氏超表面为什么要费劲把电偶极（ED）和磁偶极（MD）调到同一个频率重叠？**
<details><summary>答案</summary>
单个电偶极或磁偶极共振最多只提供 $\pi$ 的相位跳变，而且在共振处后向反射极强（透射率跌到接近 0）。当 ED 和 MD 频率简并、强度相等时（第一 Kerker 条件 / 惠更斯源），两者的后向散射场反相相消导致反射归零、透射率接近 100%，同时两个 $\pi$ 相移叠加实现完整的 $0$–$2\pi$ 连续相位调控。
</details>

**2. 某篇论文宣称其圆偏振滤光片的消光比高达 $40\;\text{dB}$（$\mathrm{ER}=10^4$），为什么审稿人还是会追问它的 CD？**
<details><summary>答案</summary>
消光比只看比值 $T_{\rm LCP}/T_{\rm RCP}$。哪怕 $T_{\rm LCP}$ 只有 $0.01$（99% 的目标光全部损失），只要 $T_{\rm RCP}=10^{-6}$ 就能算出 $40\;\text{dB}$ 的惊人消光比，但此时 $\mathrm{CD}=0.01$，能量利用率极低无法实用。反之，只看高 CD 也可能隐藏高串扰（低 ER）。因此必须同时考核 CD 与 ER/PER。
</details>

**3. 玻璃块与金属钢尺放在一起做全斯托克斯成像时，为什么玻璃块在 $\lvert S_1\rvert$ 图像里比金属亮得多？**
<details><summary>答案</summary>
光滑介质玻璃存在布儒斯特角 $\theta_B=\arctan(n)$（熔石英约 $55.3^\circ$），在 $\theta_B$ 附近 p 偏振反射率 $R_p\to 0$，反射光几乎全为 s 偏振，造成一对正交线偏振分量极度悬殊（$I_0 \gg I_{90}$），线偏振度 $\lvert S_1\rvert/S_0=(R_s-R_p)/(R_s+R_p)$ 极大；而粗糙金属钢尺没有布儒斯特零反射角且退偏明显，$\lvert S_1\rvert$ 信号远弱于玻璃。
</details>

**4. 在 $\omega$–$k_\parallel$ 图上，SPP、GMR 和 BIC 各自落在光线（Light Line）的哪一侧？为什么？**
<details><summary>答案</summary>
光线 $\omega=ck_\parallel$ 下方是倏逝束缚区（$k_z$ 为虚数），上方是辐射连续域（$k_z$ 为实数）。SPP 和普通平板波导导模都在光线**下方**，无法直接向空气辐射；GMR 是周期光栅把光线下的导模通过倒格矢折叠搬到了光线**上方**，变成可与自由空间耦合的漏模；BIC 也位于光线**上方**的辐射连续域内，但因对称性正交或干涉相消使辐射损耗归零。
</details>

**5. 为什么说“理想对称保护 BIC 在透射谱上其实看不到谷，微微打破对称反而冒出一个极尖锐的高 $Q$ 共振谷”？**
<details><summary>答案</summary>
在完全对称（$\alpha=0$）的理想 BIC 点，模场对称性与入射平面波正交，辐射耦合为零（$\gamma_{\rm rad}=0, Q_{\rm rad}=\infty$），共振线宽塌缩为零，外部光无法激发它，光谱上表现为“消失的奇点”。一旦微微打破对称（$\alpha\neq 0$），结构出现微弱净偶极矩打开一条极窄的辐射通道，理想 BIC 转为准 BIC，在光谱上立即现身为超窄高 $Q$ 法诺共振，且满足 $Q_{\rm rad}\propto \alpha^{-2}$。
</details>

**6. 为什么法诺（Fano）共振光谱天然呈“一边尖峰、一边深谷”的不对称形状？把准 BIC 的不对称度 $\alpha$ 做到趋近于零为什么反而在实验上不好用？**
<details><summary>答案</summary>
法诺共振来自“宽带连续背景通道”与“窄带离散共振通道”的相干干涉：离散通道在跨过共振频率 $\omega_0$ 时相位会剧烈翻转 $\pi$，而宽带背景相位几乎不变，导致 $\omega_0$ 一侧同相相长成峰、紧邻另一侧反相相消成谷。实验上若把 $\alpha$ 缩得过小，会导致 $Q_{\rm rad}\gg Q_{\rm loss}$ 进入欠耦合区，总 $Q$ 值已被加工粗糙度和材料吸收锁死，而辐射耦合太弱反而让共振谷急剧变浅难以测量，因此需在临界耦合 $Q_{\rm rad}\approx Q_{\rm loss}$ 附近折中设计。
</details>

---

## 8. 参考文献

1. **Cheng, J., Ansari-Oghol-Beig, D. & Mosallaei, H.** Wave manipulation with designer dielectric metasurfaces. *Optics Letters* **39**(21), 6285–6288 (2014). DOI: `10.1364/OL.39.006285`.
2. **Qian, Q., Sun, T., Yan, Y. & Wang, C.** Large-area wide-incident-angle metasurface perfect absorber in total visible band based on coupled Mie resonances. *Advanced Optical Materials* **5**, 1700064 (2017).
3. **Qian, Q., Yan, Y. & Wang, C.** Flexible metasurface black nickel with coupled Mie resonances. *Optics Letters* **43**(6), 1231–1234 (2018).
4. **Wang, R., Wang, C.-Q., Sun, T., Hu, X. & Wang, C.-H.** Simultaneous broadband and high circular dichroism with two-dimensional all-dielectric chiral metasurface. *Nanophotonics* **12**(21), 4043–4053 (2023). DOI: `10.1515/nanoph-2023-0407`.
5. **Arbabi, E., Kamali, S. M., Arbabi, A. & Faraon, A.** Full-Stokes imaging polarimetry using dielectric metasurfaces. *ACS Photonics* **5**(8), 3132–3139 (2018). DOI: `10.1021/acsphotonics.8b00362`.
6. **Sun, T., Hu, J., Zhu, X., Xu, F. & Wang, C.** Broadband single-chip full Stokes polarization-spectral imaging based on all-dielectric spatial multiplexing metalens. *Laser & Photonics Reviews* **16**, 2100650 (2022). DOI: `10.1002/lpor.202100650`.
7. **Wang, S. S. & Magnusson, R.** Theory and applications of guided-mode resonance filters. *Applied Optics* **32**(14), 2606–2613 (1993).
8. **Hsu, C. W., Zhen, B., Stone, A. D., Joannopoulos, J. D. & Soljačić, M.** Bound states in the continuum. *Nature Reviews Materials* **1**, 16048 (2016).
9. **Koshelev, K., Lepeshov, S., Liu, M., Bogdanov, A. & Kivshar, Y.** Asymmetric metasurfaces with high-$Q$ resonances governed by bound states in the continuum. *Physical Review Letters* **121**, 193903 (2018).
10. **Fano, U.** Effects of configuration interaction on intensities and phase shifts. *Physical Review* **124**(6), 1866–1878 (1961).
11. **Luk'yanchuk, B.** *et al.* The Fano resonance in plasmonic nanostructures and metamaterials. *Nature Materials* **9**, 707–715 (2010).

---

## 附录：与系列其他笔记的接口

| 内容 | 在哪篇 |
|---|---|
| 电磁波矢拆分、倏逝波与边界条件 | 《[预备知识](/learning/2026/11/17/basics-electromagnetics-for-plasmonics.html)》§2、§5、§6 |
| SPP 色散关系、光线（Light Line）与光栅动量匹配 | 《[SPPs 笔记](/learning/2026/10/27/course-SPP-plasmonics.html)》§5–§10 |
| 球形颗粒 Mie 理论精确解与电/磁多极系数 $a_n, b_n$ | 《[米氏理论](/learning/2026/11/17/course-Mie-theory.html)》§2–§5 |
| 常规波片、琼斯矩阵与圆偏振二色性背景 | 《[超表面（一）](/learning/2026/11/24/course-metasurface-generalized-snell.html)》§6、《[超表面（二）](/learning/2026/12/01/course-metasurface-planar-optics.html)》§6 |
| PB 几何相位、宽带消色差、3D 螺旋面超透镜与斩波器锁相原理 | 《[超表面（三）](/learning/2026/12/25/course-metasurface-pb-phase.html)》§2–§5 |
