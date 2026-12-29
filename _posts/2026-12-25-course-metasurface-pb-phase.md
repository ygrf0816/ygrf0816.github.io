---
layout: post
title: "[课程笔记] 超表面（三）：PB 几何相位、宽带消色差与手性螺旋超透镜"
date: 2026-12-25 18:00:00 +0800
categories: Learning
mathjax: true
type: 课程笔记
tags: [超表面与超材料, 等离激元, 光学设计]
keywords: [PB相位, 几何相位, 琼斯矩阵, 消色差超透镜, 手性超表面, 圆二色性]
summary: "从金属等离激元的损耗瓶颈切入全介质超表面，用照镜子直观图像、琼斯矩阵严谨推导与庞加莱球几何三条路线彻底讲透 Pancharatnam–Berry (PB) 几何相位（含课件公式符号勘误）；随后梳理全介质硅基梯度器件、PB+共振联合宽带消色差超透镜，以及中红外 3D 螺旋面圆二色超透镜从 4.5% 到 78.5% 的四代演进。"
cover: /assets/posts_figs/course-metasurface-pb-phase/fig01_pb_mirror_intuition.png
series: nanophotonics-course
series_order: 7
---

# [课程笔记] 超表面（三）：PB 几何相位、宽带消色差与手性螺旋超透镜

> **一句话概括**：前两讲的金属天线靠“改尺寸调共振”来凑 $0$–$2\pi$ 相位，既高损耗又强色散；这一讲换了一条截然不同的底层路线——**Pancharatnam–Berry (PB) 几何相位**：只做**一种**亚波长半波片单元，原地转个角度 $\theta$，就能给圆偏振光凭空写上 $\Phi_{\rm PB}=\pm 2\theta$ 的无色散相位。把 PB 相位与介质低损耗、共振色散补偿、三维手性结构结合起来，就长出了全介质硅基超表面、宽带消色差超透镜和中红外圆二色超透镜三大核心器件家族。

> **读前提示**：这篇接着《[超表面（一）](/learning/2026/11/24/course-metasurface-generalized-snell.html)》与《[超表面（二）](/learning/2026/12/01/course-metasurface-planar-optics.html)》往下写。§2 的 PB 相位推导会直接用到《超表面（一）》§6 的波片与琼斯矩阵记号；§4 的消色差相位拆解直接建立在《超表面（二）》§2 的超透镜相位公式 (2.4) 之上；§5 的手性圆二色性接续《超表面（二）》§6 的概念。

---

## 基本信息

| 项目 | 内容 |
|---|---|
| **笔记性质** | 课程笔记（专题整理），《超表面》系列第三篇 |
| **依据** | 课程 PPT（SOOCHOW UNIVERSITY）第五部分 §V（新型材料、全介质 PB 相位、宽带消色差与三维手性螺旋超表面，p.76–131），2026-12-25 整理 |
| **核心文献** | Pancharatnam (*Proc. Indian Acad. Sci. A* 1956)；Berry (*J. Mod. Opt.* 1987)；West *et al.* (*Laser Photonics Rev.* 2010)；Lin *et al.* (*Science* 2014)；Wang *et al.* (*Nat. Commun.* 2017)；Yang, Chen, Nelson & Zhan (*Opt. Lett.* 2009)；Gansel *et al.* (*Science* 2009)；Hu *et al.* (*Opt. Express* 2016)；He *et al.* (*Adv. Opt. Mater.* 2019)；Wang & Wang (*Optica* 2021；*Laser Photonics Rev.* 2022) |
| **内容主线** | 金属等离激元瓶颈与新材料 → **PB 几何相位原理（直观 + 琼斯矩阵 + 庞加莱球）** → 全介质硅基原型器件 → PB + 共振宽带消色差 → 中红外 3D 螺旋面圆二色超透镜四代演进 |
| **配套图** | 4 张原创原理与数值图 + 33 张精修课件原片 |

---

## 目录

1. [为什么要从金属走向全介质：等离激元超表面的瓶颈与新材料](#1-为什么要从金属走向全介质等离激元超表面的瓶颈与新材料)
2. [重中之重：PB 几何相位的物理图像与严谨数学推导](#2-重中之重pb-几何相位的物理图像与严谨数学推导)
3. [PB 相位应用（一）：全介质硅基梯度超表面三大原型器件](#3-pb-相位应用一全介质硅基梯度超表面三大原型器件)
4. [PB 相位应用（二）：PB 相位 + 集成共振实现宽带消色差超表面](#4-pb-相位应用二pb-相位--集成共振实现宽带消色差超表面)
5. [重要应用器件专题：三维手性螺旋超表面与圆二色超透镜演进](#5-重要应用器件专题三维手性螺旋超表面与圆二色超透镜演进)
6. [三种相位调控机制全景对比](#6-三种相位调控机制全景对比)
7. [公式速查表](#7-公式速查表)
8. [自检题](#8-自检题)
9. [参考文献](#9-参考文献)

---

## 记号约定

| 记号 | 含义 |
|---|---|
| $\theta$ 或 $\alpha$ | 微纳半波片单元主轴相对参考坐标轴的空间旋转角（课件 p.88–89 记为 $\theta$，p.90–91 记为 $\alpha$，物理完全相同） |
| $\Phi_{\rm PB}$ | Pancharatnam–Berry 几何相位，$\Phi_{\rm PB}=\pm 2\alpha$（或 $\pm 2\theta$） |
| $\lvert L\rangle, \lvert R\rangle$（LCP, RCP） | 左旋、右旋圆偏振态，琼斯矢量分别为 $$\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ i\end{bmatrix}$$ 与 $$\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -i\end{bmatrix}$$ |
| $$T = \mathrm{diag}(t_{xx}, t_{yy})$$ | 未旋转（$\alpha=0$）无手性各向异性单元的局部琼斯透射矩阵 |
| $R(\alpha)$ | 二维平面坐标旋转矩阵 |
| $$\delta = \phi_y - \phi_x$$ | 单元两正交本征主轴（如 TE/TM）之间的相位延迟 |
| $$\eta_{\rm cross},\;\eta_{\rm co}$$ | 交叉圆偏振转换效率（携带 PB 相位）与共偏振残留占比（0 级未调制光） |
| $\Omega$ | 偏振态演化路径在庞加莱球上所张的立体角 |
| $\varphi(R,\lambda_{\max}),\;\Delta\varphi(R,\lambda)$ | 宽带消色差超透镜拆解出的基础相位（PB 相位提供）与色散补偿相位（结构共振提供） |

---

## 1. 为什么要从金属走向全介质：等离激元超表面的瓶颈与新材料

前两讲的主角几乎全是金、银做的 V 形天线和金属膜狭缝。它们把相位突变的概念立了起来，但一落到实际光学器件（尤其是可见光和近红外透射器件）上，金属等离激元立刻撞上三堵硬墙。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_plasmonic_limits.jpg" alt="课件原片：金属等离激元超表面的材料局限" />
</div>

*课件原片（p.84）：贵金属在可见光和近红外的高欧姆损耗、不可调等离子体频率（约 2000 THz），以及与 CMOS 半导体工艺不兼容，是金属等离激元超表面落地最大的三道门槛*

这三道门槛可以压缩成三句话：

1. **欧姆损耗太高**：金、银自由电子浓度极高，在红外和微波段表现不错，但一进入光通信和可见光波段，带间跃迁和自由电子散射把大量光能变成了热，透射效率常被压在 20%–50% 以下。
2. **等离子体频率“焊死了”**：贵金属的等离子体频率 $\omega_p \sim 2000\;\text{THz}$ 无法靠外场调控，很难做成动态可切换器件。
3. **与 CMOS 工艺不兼容**：金在硅基半导体产线里是致命的深能级杂质污染源，很难和现有的芯片、图像传感器直接单片集成。

面对这三道墙，学界分出两条突围路线：

- **路线 A：寻找替代贵金属的新型等离激元材料**。West 等人在 *Laser & Photonics Reviews*（2010）中系统评估了透明导电氧化物（TCOs，如 ITO、AZO、GZO，在近红外损耗低且载流子浓度可电调数个量级）和过渡金属氮化物（如 $\mathrm{TiN}$、$\mathrm{ZrN}$，可见光区光学性能可媲美金，且耐高温、兼容 CMOS），还可以与液晶、硫系玻璃、$\mathrm{VO_2}$ 等相变材料结合实现动态可调超表面 [West *et al.*, 2010]。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_new_plasmonic_materials.jpg" alt="课件原片：新型高性能表面等离激元超表面材料" />
</div>

*课件原片（p.85）：TCO、TiN 等无机陶瓷与相变材料构成的新型可调谐等离激元平台，引用 West et al., Laser Photonics Rev. 4, 795 (2010)*

- **路线 B：干脆抛弃金属，转向全介质（All-Dielectric）超表面**。2014 年斯坦福大学 Mark Brongersma 组（第一作者林典民，合作者 Erez Hasman）在 *Science* 上发表里程碑工作《Dielectric gradient metasurface optical elements》[Lin *et al.*, 2014]，用高折射率半导体（硅）纳米梁直接构成亚波长半波片，再叠加 **Pancharatnam–Berry (PB) 几何相位**，在可见光波段做出超薄、低损耗、高效率且完全兼容半导体工艺的平面光学器件。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_dielectric_pb_intro.jpg" alt="课件原片：基于 P-B 位相的全介质超表面材料" />
</div>

*课件原片（p.86）：Lin et al., Science 345, 298 (2014) 打开了全介质梯度超表面（DGMOE）的大门——既摆脱金属损耗，又借助 PB 相位大幅简化相位编码*

这就引出了本讲真正的主角：**PB 几何相位**。

---

## 2. 重中之重：PB 几何相位的物理图像与严谨数学推导

先抛开所有矩阵，问一个最直白的问题：**把同一个微纳结构原地转一个角度 $\theta$，它的厚度没变、折射率没变、共振波长也没变，光走过的光程完全一样——那凭什么出射光的相位会平白无故多出一个 $2\theta$？**

这一节我们分三步把这件事彻底讲透：**先用大白话建立牢不可破的直觉（§2.1），再用琼斯矩阵一步步严密推出来并给课件纠错（§2.2），最后用庞加莱球把几何本质升维打通（§2.3）**。

### 2.1 大白话讲透原理：半波片 = 对偏振做“照镜子”

先看最核心的两张课件图（p.89 与 p.88），我们把图里的每一个箭头拆开看。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_pb_hwp_mechanism.jpg" alt="课件原片：半波片产生 PB 相位的偏振分解示意图" />
</div>

*课件原片（p.89，核心原图之一）：入射左旋圆偏振 $\lvert\mathrm{LCP}\rangle$ 经过半波片后变为右旋圆偏振 $\lvert\mathrm{RCP}\rangle$。左图 (a) 波片未旋转（$\theta=0$），$E_x$ 延迟 $\pi$ 反向，附加相位为 $0$；右图 (b) 波片主轴旋转 $\theta=\pi/8$，出射 $\lvert\mathrm{RCP}\rangle$ 的瞬时偏振方向比 (a) 多转了 $\varphi=2\theta=\pi/4$*

**第一步：半波片对线偏振干了什么？——就是“照镜子”！**

回想《超表面（一）》§6：所谓**半波片（Half-Wave Plate, HWP）**，就是沿着它的一条主轴（快轴）光走得快，沿着垂直的另一条主轴（慢轴）光走得慢，走完之后慢轴分量比快轴分量正好落后半个波长（相位差 $\pi$，也就是乘一个 $-1$ 翻个个儿）。

现在想象一个平面镜（就是半波片的**快轴**）：

- 沿镜面方向的分量：不变（乘 $+1$）；
- 垂直镜面方向的分量：反向（乘 $-1$）。

把这两个合起来，不就是初中学过的**轴对称镜像反射**吗？**任何偏振矢量穿过半波片，结果就是关于半波片快轴做一次镜面翻转！**

接下来是最关键的一条几何常识：假设入射矢量固定在水平方向（$0^\circ$），镜面（快轴）转过 $\theta$ 角，那么镜子里的像会转过多少度？——**$2\theta$**！（入射矢与镜面夹角为 $\theta$，像在镜面另一侧同样成 $\theta$ 角，所以像与原入射矢的夹角恰好是 $\theta+\theta = 2\theta$。）

**第二步：把“线偏振”换成“旋转着的圆偏振”，空间转角就自动变成了“时间相位”！**

圆偏振光是什么？你可以把它想象成一块**匀速旋转的手表秒针**——电场矢量大小不变，每一周期匀速扫过 $360^\circ$：

- **左旋圆偏振（LCP）**：假设在 $t=0$ 这一瞬间，秒针刚好指向 12 点钟（课件 p.89 中蓝色箭头 $E_y$ 向上、滞后 $\pi/2$ 的绿色箭头 $E_x$ 向左，整体逆时针旋转）；
- **照一次镜子（经过 $\theta=0$ 的半波片，图 a）**：镜面竖直（沿着 12 点–6 点方向）。照镜子会把“逆时针转”翻成“顺时针转”（所以 **LCP 一定变成 RCP**！），而在 $t=0$ 这一瞬间，原本指着 12 点钟的指针恰好躺在镜面上，照完镜子**依然指着 12 点钟**。我们把这根指针的起始位置记作**基准相位 $0$**。
- **把镜子（半波片主轴）顺时针转 $\theta = 22.5^\circ = \pi/8$（图 b）**：同一时刻 $t=0$，入射 LCP 的指针还是指着 12 点钟；它关于斜了 $22.5^\circ$ 的镜面做一次镜像翻转，出射 RCP 的指针就会落到 **顺时针 $2\times 22.5^\circ = 45^\circ$（1 点半钟方向）**！

**高潮来了！** 现在请同时盯着图 (a) 和图 (b) 出射的两束光：

- 它们都是**顺时针旋转**的右旋圆偏振光（RCP），转速完全一样（角频率都是 $\omega$）；
- 但在同一个时刻 $t=0$，图 (a) 的秒针刚走到 12 点钟，图 (b) 的秒针已经提前走到 1 点半钟（领先了 $45^\circ = \pi/4$）！
- 对于两束同频率、同旋向的圆偏振光来说，**“同一时刻旋转指针领先 $2\theta$ 角度”在波动光学里就是“相位超前 $2\theta$”**！

再反过来想：如果入射的是**右旋圆偏振（RCP）**，经半波片变成**逆时针旋转**的 LCP；镜子同样顺时针转 $\theta$，指针同样被反射到顺时针 $2\theta$ 的位置——但对**逆时针**旋转的秒针来说，位置落在顺时针 $2\theta$ 意味着它**落后**了 $2\theta$，所以附加相位变成 **$-2\theta$**！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_pb_elements_core.jpg" alt="课件原片：PB 相位光学元件与 8 档取向角调控原理" />
</div>

*课件原片（p.88，核心原图之二）：8 个不同取向角的硅光栅半波片（相邻旋转 $\pi/8 = 22.5^\circ$），将入射 LCP 全部转为 RCP，并依次附加 $0, \pi/4, \pi/2, 3\pi/4, \pi, 5\pi/4, 3\pi/2, 7\pi/4$ 的相位延迟，覆盖完整 $0$–$2\pi$，理论衍射效率高于 95%*

把上面的大白话和课件 p.88 对照一遍，整张图瞬间就活了：

- 单元只需旋转 **$0^\circ \to 180^\circ$**（半圈！因为长条光栅转 $180^\circ$ 就和自己重合了），附加相位就已经精准扫满 **$0 \to 360^\circ$（整整一个 $2\pi$）**；
- 因为所有 8 个单元的**几何尺寸完全一模一样**，只是摆放朝向不同，所以它们在设计波长处的透过率振幅天然处处相等——彻底根治了 V 形天线“调相位时振幅乱跳”的老毛病！
- 最震撼的一点：**镜像反射的几何规律跟波长 $\lambda$ 毫无关系**！只要单元还是个有效的双折射结构，无论入射光波长怎么变，旋转角 $\theta$ 贡献的相位**永远铁打不动地等于 $\pm 2\theta$**。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/fig01_pb_mirror_intuition.png" alt="图1 PB 几何相位的三重物理图像" />
</div>

*图 1（原创重绘）PB 几何相位的三重物理图像：**(a)** 半波片对偏振矢量的作用等价于关于快轴做镜像反射，轴转 $\theta$ 导致像转 $2\theta$；**(b)** 对旋转着的圆偏振光而言，空间指针提前 $2\theta$ 等价于时间相位超前 $2\theta$；**(c)** 庞加莱球上两条经线围出的球面月牙立体角 $\Omega=4\theta$，几何相位 $\Phi_{\rm PB}=\Omega/2=2\theta$*

---

### 2.2 严谨的数学推导：琼斯（Jones）矩阵法（附课件勘误）

大白话让我们“信了”，但工程设计与科研计算需要精确的数学公式：如果不是理想半波片（比如波长偏离设计点，相位差 $\delta\ne\pi$）怎么办？共偏振残留有多少？效率怎么算？这些全靠**琼斯矩阵**一锤定音。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_jones_setup.jpg" alt="课件原片：利用琼斯矩阵推导几何相位（设定）" />
</div>

*课件原片（p.90）：典型各向异性硅纳米柱单元（长轴与水平轴夹角为 $\alpha$），入射 LCP 琼斯矢量 (2-33) 及未旋转传输矩阵 (2-34)；图 2-7(b) 仿真验证了 LCP→RCP 与 RCP→LCP 具有相反斜率 $\pm 2\alpha$*

#### 第一步：写出入射态与未旋转传输矩阵

取正交线偏振基 $$\{\hat{\mathbf{e}}_x, \hat{\mathbf{e}}_y\}$$，左右旋圆偏振的归一化琼斯矢量定义为

$$
\mathbf{E}_{\rm LCP} = \frac{1}{\sqrt{2}}\begin{bmatrix}1 \\ i\end{bmatrix},
\qquad
\mathbf{E}_{\rm RCP} = \frac{1}{\sqrt{2}}\begin{bmatrix}1 \\ -i\end{bmatrix}.
\tag{2.1}
$$

（注：左右旋的符号约定取决于时间因子取 $e^{-i\omega t}$ 还是 $e^{+i\omega t}$ 以及迎光/顺光视角；本文与课件 p.90–91 保持完全一致，取 $\mathbf{E}_{\rm LCP}=\frac{1}{\sqrt{2}}[1,i]^{\rm T}$。）

当微纳单元（例如椭圆硅纳米柱或矩形硅光栅）未旋转（主轴沿 $x, y$，即 $\alpha=0$）时，一般传输矩阵为 $$T = \begin{bmatrix}t_{xx}&t_{xy}\\t_{yx}&t_{yy}\end{bmatrix}$$。因为结构关于自身长短轴对称、**在几何上没有手性**，不会把纯 $x$ 偏振变成 $y$ 偏振，所以非对角项严格为零（$$t_{xy}=t_{yx}=0$$）：

$$
T = \begin{bmatrix}t_{xx} & 0 \\ 0 & t_{yy}\end{bmatrix},
\tag{2.2}
$$

其中 $$t_{xx} = \lvert t_{xx}\rvert e^{i\phi_x}$$、$$t_{yy} = \lvert t_{yy}\rvert e^{i\phi_y}$$ 是沿结构两个本征主轴的复透射系数。

#### 第二步：把微纳结构逆时针旋转 $\alpha$ 角

当结构在实验室坐标系中逆时针旋转 $\alpha$ 角时，求解出射场要走三步标准的**基变换**：

1. 用旋转矩阵 $R(\alpha)$ 把入射场从实验室坐标系投影到结构的局部主轴坐标系；
2. 在局部主轴坐标系里乘以对角矩阵 $T$；
3. 用逆旋转矩阵 $R(-\alpha) = R^{\rm T}(\alpha)$ 把出射场转回实验室坐标系。

因此旋转后的传输矩阵为

$$
T^{\alpha} = R(-\alpha)\,T\,R(\alpha),
\qquad
R(\alpha) = \begin{bmatrix}\cos\alpha & \sin\alpha \\ -\sin\alpha & \cos\alpha\end{bmatrix}.
\tag{2.3}
$$

把三个 $2\times 2$ 矩阵老老实实乘开：

$$
\begin{aligned}
T^{\alpha}
&= \begin{bmatrix}\cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha\end{bmatrix}
   \begin{bmatrix}t_{xx} & 0 \\ 0 & t_{yy}\end{bmatrix}
   \begin{bmatrix}\cos\alpha & \sin\alpha \\ -\sin\alpha & \cos\alpha\end{bmatrix} \\[6pt]
&= \begin{bmatrix}
t_{xx}\cos^2\alpha + t_{yy}\sin^2\alpha & (t_{xx}-t_{yy})\sin\alpha\cos\alpha \\
(t_{xx}-t_{yy})\sin\alpha\cos\alpha & t_{xx}\sin^2\alpha + t_{yy}\cos^2\alpha
\end{bmatrix}.
\end{aligned}
\tag{2.4}
$$

用倍角公式 $\cos^2\alpha=\frac{1+\cos 2\alpha}{2}$、$\sin^2\alpha=\frac{1-\cos 2\alpha}{2}$、$\sin\alpha\cos\alpha=\frac{\sin 2\alpha}{2}$ 整理，立刻显现出极其优美的结构：

$$
T^{\alpha}
= \frac{t_{xx}+t_{yy}}{2}\begin{bmatrix}1 & 0 \\ 0 & 1\end{bmatrix}
+ \frac{t_{xx}-t_{yy}}{2}\begin{bmatrix}\cos 2\alpha & \sin 2\alpha \\ \sin 2\alpha & -\cos 2\alpha\end{bmatrix}.
\tag{2.5}
$$

#### 第三步：作用于圆偏振入射光（一行见证奇迹）

其实还有一条更优雅的捷径——直接利用**圆偏振态是旋转算符的本征态**！验证如下：

$$
R(\alpha)\begin{bmatrix}1 \\ \pm i\end{bmatrix}
= \begin{bmatrix}\cos\alpha \pm i\sin\alpha \\ -\sin\alpha \pm i\cos\alpha\end{bmatrix}
= e^{\pm i\alpha}\begin{bmatrix}1 \\ \pm i\end{bmatrix}.
\tag{2.6}
$$

现在把 $T^{\alpha}=R(-\alpha)TR(\alpha)$ 一步步作用到入射左旋圆偏振 $$\mathbf{E}_{\rm in} = \mathbf{E}_{\rm LCP} = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\ i\end{bmatrix}$$ 上：

1. **转到局部系**：$$R(\alpha)\mathbf{E}_{\rm LCP} = \frac{e^{i\alpha}}{\sqrt{2}}\begin{bmatrix}1\\ i\end{bmatrix}$$；
2. **经各向异性矩阵 $T$ 作用并拆成左右旋之和**：

$$
T\begin{bmatrix}1\\ i\end{bmatrix}
= \begin{bmatrix}t_{xx}\\ i t_{yy}\end{bmatrix}
= \frac{t_{xx}+t_{yy}}{2}\begin{bmatrix}1\\ i\end{bmatrix}
+ \frac{t_{xx}-t_{yy}}{2}\begin{bmatrix}1\\ -i\end{bmatrix};
\tag{2.7}
$$

3. **再乘 $R(-\alpha)$ 转回实验室系**：利用式 (2.6)，第一项 $$\begin{bmatrix}1\\ i\end{bmatrix}$$ 吃进因子 $e^{-i\alpha}$，正好和第一步的 $e^{+i\alpha}$ **抵消**；而第二项 $$\begin{bmatrix}1\\ -i\end{bmatrix}$$ 吃进因子 **$e^{+i\alpha}$**，和第一步的 $e^{+i\alpha}$ **叠加成 $e^{i2\alpha}$**！

最终得到完整、严格的输出电场：

$$
\boxed{\;
\mathbf{E}_{\rm out} = T^{\alpha}\,\mathbf{E}_{\rm LCP}
= \frac{t_{xx}+t_{yy}}{2}\underbrace{\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ i\end{bmatrix}}_{\text{共偏振 }\mathbf{E}_{\rm LCP}}
+ \frac{t_{xx}-t_{yy}}{2}\,e^{i2\alpha}\underbrace{\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -i\end{bmatrix}}_{\text{交叉偏振 }\mathbf{E}_{\rm RCP}}
\;}
\tag{2.8}
$$

同理，若入射光为右旋圆偏振 $$\mathbf{E}_{\rm in} = \mathbf{E}_{\rm RCP} = \frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -i\end{bmatrix}$$，只需把上述推导中的 $i \to -i$，立刻得到：

$$
\boxed{\;
\mathbf{E}_{\rm out} = T^{\alpha}\,\mathbf{E}_{\rm RCP}
= \frac{t_{xx}+t_{yy}}{2}\underbrace{\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ -i\end{bmatrix}}_{\text{共偏振 }\mathbf{E}_{\rm RCP}}
+ \frac{t_{xx}-t_{yy}}{2}\,e^{-i2\alpha}\underbrace{\frac{1}{\sqrt{2}}\begin{bmatrix}1\\ i\end{bmatrix}}_{\text{交叉偏振 }\mathbf{E}_{\rm LCP}}
\;}
\tag{2.9}
$$

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_jones_derivation.jpg" alt="课件原片：琼斯矩阵推导结果与几何相位公式" />
</div>

*课件原片（p.91）：式 (2-35) 与 (2-36) 给出出射光的共偏振项与携带 $e^{i2\alpha}$ 的交叉偏振项。**勘误提示**：原课件式 (2-36) 第二项系数误印为 $$(t_{xx}+t_{yy})$$，正确应为 $$(t_{xx}-t_{yy})$$（见下方验证）*

> **重要勘误（学习时务必留意）**：课件第 91 页式 (2-36) 把第二项（交叉偏振项）的系数误印成了 $$\frac{1}{2\sqrt{2}}(t_{xx}+t_{yy})$$，**正确的系数是 $$\frac{1}{2\sqrt{2}}(t_{xx}-t_{yy})$$**。
>
> 用两个极端物理情形一眼就能验证为什么必须是减号：
> - **各向同性介质**（$$t_{xx}=t_{yy}$$，比如一块普通玻璃板）：旋转玻璃板不会改变任何物理，也不可能把 LCP 变成 RCP，所以交叉偏振项必须为零——只有 $$(t_{xx}-t_{yy})$$ 才满足这一点；
> - **理想半波片**（$$t_{yy}=-t_{xx}$$，相位差 $\pi$）：此时 $$(t_{xx}+t_{yy})=0$$，共偏振残留彻底消失；而 $$(t_{xx}-t_{yy})=2t_{xx}$$，全部能量 100% 转化为携带 PB 相位 $e^{\pm i2\alpha}$ 的交叉圆偏振光！

#### 第四步：从式 (2.8) 直接读出四条黄金结论

令无损各向异性单元的透射系数为 $$t_{xx}=e^{i\phi_x}$$、$$t_{yy}=e^{i\phi_y}$$，相位延迟记作 $$\delta=\phi_y-\phi_x$$，代入 (2.8) 取模平方，立刻得到两条极其简洁的效率公式：

$$
\eta_{\rm co} = \left\lvert\frac{t_{xx}+t_{yy}}{2}\right\rvert^{2} = \cos^{2}\!\left(\frac{\delta}{2}\right),
\qquad
\eta_{\rm cross} = \left\lvert\frac{t_{xx}-t_{yy}}{2}\right\rvert^{2} = \sin^{2}\!\left(\frac{\delta}{2}\right).
\tag{2.10}
$$

1. **为什么单元必须按“半波片”设计？** 由 (2.10)，当且仅当 $\delta=\pi$（半波片条件）时，$\eta_{\rm cross}=\sin^2(\pi/2)=100\%$，$\eta_{\rm co}=0$——能量全进调制光束，没有烦人的 0 级未调制背景光。若做成四分之一波片（$\delta=\pi/2$），效率直接掉到 50%；若偏离半波片设计波长，**PB 相位 $\pm 2\alpha$ 依然精确不飘移，只是转化效率 $\sin^2(\delta/2)$ 会下降、0 级背景光重新冒出来**！
2. **几何相位与动态相位彻底解耦**：式 (2.8) 中交叉偏振项完整的复振幅其实是 $$t_{\rm cross} = \frac{1}{2}(t_{xx}-t_{yy})\,e^{\pm i2\alpha} = -i\sin(\delta/2)\,e^{i\bar\phi}\,e^{\pm i2\alpha}$$（其中 $$\bar\phi=(\phi_x+\phi_y)/2$$ 是单元自身的平均**动态/传播相位**）。也就是说，总相位严格写成两项之和：

$$
\Phi_{\rm total}(x,y;\lambda) = \underbrace{\bar\phi(x,y;\lambda)}_{\text{动态相位（依赖几何尺寸与}\lambda\text{）}} \;\pm\; \underbrace{2\alpha(x,y)}_{\text{PB 几何相位（仅依赖转角，与}\lambda\text{无关）}}.
\tag{2.11}
$$

这句话就是后面 §4 实现宽带消色差超透镜的总钥匙！
3. **自旋锁定（Spin-Locked）特性**：式 (2.8) 和 (2.9) 表明，同一块 PB 超表面，LCP 入射看到的是 $+2\alpha(x,y)$，RCP 入射看到的是 $-2\alpha(x,y)$——**相位分布整体取反**！于是：
   - 线性相位梯度（光栅）会把 LCP 和 RCP 折向相反角度（圆偏振分束）；
   - 聚焦相位（凸透镜）对 LCP 是会聚透镜，对 RCP 就会自动变成**发散的凹透镜**！
4. **物理旋转 $180^\circ$ 对应相位 $360^\circ$**：因为系数是 $2\alpha$，所以单元只需转半圈（$0 \to \pi$）就能覆盖 $[0,2\pi)$ 全相位。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/fig02_jones_efficiency_and_dispersion.png" alt="图2 琼斯矩阵导出的偏振转换效率与 PB 几何相位调控律" />
</div>

*图 2（原创绘制）**(a)** 无损单元的交叉偏振效率 $\eta_{\rm cross}=\sin^2(\delta/2)$ 与共偏振残留 $\eta_{\rm co}=\cos^2(\delta/2)$ 随相位延迟 $\delta$ 的变化，半波片 $\delta=\pi$ 为唯一 100% 转换点；**(b)** PB 相位 $\Phi_{\rm PB}=\pm 2\alpha$ 的线性规律与自旋锁定，每步 $22.5^\circ$ 对应 $\pi/4$ 相位台阶*

---

### 2.3 更高维的几何统一：庞加莱球与 Pancharatnam–Berry 定理

为什么这种相位叫“几何相位”而不是“旋转相位”？这就得追溯到课件 p.87 底部引用的两篇殿堂级经典文献：

- **1956 年，印度光学家 S. Pancharatnam** 在研究晶体偏振光干涉时发现：一束偏振态沿闭合路径演化回初始偏振态后，除了通常的动力学光程相位外，还会多出一个额外相移，大小等于该闭合路径在**庞加莱球（Poincaré sphere）**上所围面积（立体角 $\Omega$）的一半 [Pancharatnam, 1956]；
- **1987 年，英国物理学家 M. V. Berry** 将其与自己 1984 年提出的量子绝热贝里相位统一在一起，确立了 **Pancharatnam–Berry (PB) 相位** 这一名称 [Berry, 1987]：

$$
\Phi_{\rm PB} = \pm\frac{\Omega}{2}.
\tag{2.12}
$$

把我们的半波片放进庞加莱球里（回看图 1c），一切豁然开朗：

- 庞加莱球的**北极**代表 LCP（$\lvert L\rangle$），**南极**代表 RCP（$\lvert R\rangle$），**赤道**代表各种方位角的线偏振态；
- 注意赤道上的经度角是物理方位角的 **2 倍**（物理转 $90^\circ$ 正交，在庞加莱球上是对径点 $180^\circ$）；
- 光从北极 $\lvert L\rangle$ 经半波片演化到南极 $\lvert R\rangle$，轨迹是球面上的一条**经线**；快轴转角为 $0$ 和 $\theta$ 的两个半波片，对应两条经度相差 **$2\theta$** 的经线；
- 这两条经线在单位球面上夹出一个“西瓜瓣”（球面月牙），它的立体角是

$$
\Omega = 2 \times (\text{经度差}) = 2 \times (2\theta) = 4\theta.
\tag{2.13}
$$

代入 Pancharatnam–Berry 公式 (2.12)，立刻得到

$$
\Phi_{\rm PB} = \frac{\Omega}{2} = \frac{4\theta}{2} = 2\theta.
\tag{2.14}
$$

三条路线——**大白话照镜子、琼斯矩阵硬算、庞加莱球立体角**——严丝合缝地指向同一个结果 $\Phi_{\rm PB}=\pm 2\theta$。到这里，PB 相位的原理就真正吃透了。

---

## 3. PB 相位应用（一）：全介质硅基梯度超表面三大原型器件

理解了 PB 相位之后，落地第一步是**造一个亚波长厚度的全介质半波片**。如果用天然双折射晶体（比如方解石，双折射 $\Delta n\approx 0.17$），100 nm 厚度在 550 nm 波长下只能给出不到 $0.06\pi$ 的相位差，几乎为零。怎么在 100 nm 厚度内硬憋出 $\pi$ 的相位差？

Lin 等人（*Science* **345**, 298, 2014）给出了非常漂亮的解法：**利用高折射率硅纳米光栅（纳米鳍）的强形态双折射 + 偶极/波导共振** [Lin *et al.*, 2014]。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_si_grating_hwp.jpg" alt="课件原片：高折射率硅光栅实现亚波长半波片功能" />
</div>

*课件原片（p.87）：石英基底上的硅纳米光栅（厚 100 nm、线宽 120 nm、周期 400 nm、占空比 60%），在 550 nm 波长处 TE 与 TM 偏振透射相位差恰好达到 $\pi$，实现亚波长半波片；底部黑虚线对比显示同厚度（100 nm）方解石几乎无相位延迟。左下角注有 Pancharatnam (1956) 与 Berry (1987) 奠基文献*

有了这个厚度仅 **100 nm** 的硅纳米光栅半波片作为“乐高积木”，只要按不同功能要求的相位分布 $\Phi(x,y)$，在每个像素处把硅光栅旋转到 $\theta(x,y) = \Phi(x,y)/2$，就能做出一整套全介质平面光学器件（Dielectric Gradient Metasurface Optical Elements, DGMOEs）：

### 3.1 硅基超表面锥形透镜（Axicon / 贝塞尔光束）

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_si_axicon.jpg" alt="课件原片：全介质硅基超表面锥形透镜" />
</div>

*课件原片（p.92）：Lin et al. (Science 2014) 实现的硅基超表面锥形透镜——将传统玻璃锥镜 5 mm 的厚度压缩到 100 nm（薄 50,000 倍）；550 nm 左旋圆偏振高斯光入射后，在透射侧形成长焦深、无衍射的贝塞尔光束（图 E 的 XZ 光强分布像一根细长光针）*

回顾《超表面（二）》§4，锥形镜只需沿径向写入线性相位 $\Phi(r) = -\frac{2\pi}{\lambda_0}r\sin\xi$。换成 PB 相位后，设计极其简单：让硅纳米光栅的朝向角随半径 $r$ 线性旋转 $\theta(r) = -\frac{\pi}{\lambda_0}r\sin\xi$ 即可。图 D 的 SEM 照片里能清楚看到几千条旋转排布的纳米硅线栅，把 5 mm 厚的玻璃圆锥压成了 100 nm 的平面薄膜。

### 3.2 硅基超表面闪耀光栅（Blazed Grating / 自旋分束）

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_si_blazed_grating.jpg" alt="课件原片：全介质硅基超表面闪耀光栅" />
</div>

*课件原片（p.93）：周期 $3.2\,\mu\text{m}$ 的硅基闪耀光栅（Lin et al., Science 2014）。图 A 清晰标出 LCP（红）与 RCP（绿）看到相反斜率的锯齿相位；图 C 实验拍到 550 nm 下 RCP 向左偏折、LCP 向右偏折、线偏振一分为二；图 D、E 展示了衍射效率与 0 级残留随波长的变化*

这张课件把 §2.2 推导出的**两个核心推论**一次性演活了：

1. **图 C（自旋分束 / 光子自旋霍尔效应）**：硅光栅沿 $x$ 方向每走 $3.2\,\mu\text{m}$ 旋转 $180^\circ$。LCP 感受到斜率为 $+2\pi/\Gamma$ 的相位梯度，偏折到 $+1$ 级（右侧亮斑）；RCP 感受到 $-2\pi/\Gamma$，偏折到 $-1$ 级（左侧亮斑）；线偏振光等于等幅的 LCP + RCP 叠加，于是对称劈成左右两束！
2. **图 D、E（带宽与效率解耦的实验铁证）**：随着波长从 500 nm 扫到 560 nm 再到 690 nm，硅光栅的相位延迟 $\delta(\lambda)$ 逐渐偏离 $\pi$（回看 p.87 图 B，在 690 nm 处 $\delta$ 已跌到约 $0.3\pi$）。按我们的效率公式 (2.10)，交叉偏振效率 $\sin^2(\delta/2)$ 大幅下跌，未调制的 0 级中心亮斑迅速变强（图 E 中 $\lambda=690\;\text{nm}$ 几乎全是 0 级）；**但只要还有 $+1$ 级光存在，它的相位梯度依然由转角精确锁定**！

### 3.3 硅基超表面透镜（Metalens）

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_si_metalens.jpg" alt="课件原片：全介质硅基超表面透镜" />
</div>

*课件原片（p.96）：Lin et al. (Science 2014) 的硅基超透镜，焦距 $f=100\,\mu\text{m}$、数值孔径 $\text{NA}=0.43$。波长 550 nm 的平面 RCP 光入射后，聚焦为 LCP 衍射极限光斑（实测尺寸 670 nm，接近理论衍射极限 $\sim 0.5\lambda/\text{NA}\approx 640\;\text{nm}$）。（注：原课件图 B 文字说明中“锥形透镜镜”系“超表面透镜”之笔误）*

把《超表面（二）》的双曲透镜相位 $\Phi(r) = -\frac{2\pi}{\lambda_0}\left(\sqrt{f^2+r^2}-f\right)$ 除以 2，就得到每个位置硅光栅的旋转角 $\theta(r)$。值得注意的是偏振态的翻转：**入射是右旋圆偏振（RCP），聚焦后的焦斑一定是左旋圆偏振（LCP）**——这是 PB 相位必然伴随偏振手性翻转的直接体现。

---

## 4. PB 相位应用（二）：PB 相位 + 集成共振实现宽带消色差超表面

全介质硅基 PB 超表面解决了金属损耗问题，却没解决《超表面（二）》§7 留下的最大痛点——**色差（Chromatic Aberration）**！

为什么纯 PB 超透镜一定有剧烈色差？请看一眼聚焦公式：

$$
\varphi_{\rm Lens}(R,\lambda) = -\frac{2\pi}{\lambda}\left(\sqrt{R^{2}+f^{2}}-f\right).
\tag{4.1}
$$

**矛盾就在这里**：理想透镜在半径 $R$ 处所需的相位 $\varphi_{\rm Lens}(R,\lambda)$ 必须**反比于波长 $\lambda$**（即正比于波数 $1/\lambda$）；但纯 PB 相位 $\Phi_{\rm PB}(R)=\pm 2\alpha(R)$ 却是**与波长 $\lambda$ 完全无关的常数**！于是如果按 550 nm 排好了转角，换成 650 nm 光入射时，相位梯度相对变“缓”了，焦距就会按 $f(\lambda)\propto 1/\lambda$ 剧烈漂移——白光一照，焦点拉成一条五颜六色的“彩虹焦线”。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_achromatic_intro.jpg" alt="课件原片：宽带消色差光学超表面器件" />
</div>

*课件原片（p.97）：Wang et al. (Nature Communications 8, 187, 2017) 提出将等离激元集成共振与 PB 相位结合，在 1200–1680 nm 连续近红外波段内实现反射式宽带消色差超透镜（效率 ~12%）与消色差梯度偏折器*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_achromatic_schematic.jpg" alt="课件原片：色差超透镜与消色差超透镜对比" />
</div>

*课件原片（p.98）：左图色差超透镜在不同波长下焦距漂移，形成彩虹状焦线；右图宽带消色差超透镜（BAML）经相位色散补偿后，所有波长汇聚到同一个焦面上的同一个点*

### 4.1 消色差的数学拆解：把相位切成“与 $\lambda$ 无关”和“与 $1/\lambda$ 线性相关”两半

2017 年南京大学祝世宁/李涛团队与台湾大学蔡定平（Din-Ping Tsai）团队合作在 *Nature Communications* 上发表了极具启发性的工作 [Wang *et al.*, 2017]。他们的核心洞察，就写在课件 p.99–100 的两行等式里：

要消色差，单元附加相位 $\Phi_1(x,y;\lambda)$ 必须在整个工作波段 $$\lambda\in[\lambda_{\min},\lambda_{\max}]$$ 内，与空间传播光程相位 $\Phi_2 = \frac{2\pi}{\lambda}\Delta L(R)$ **处处反相关**（之和恒为常数）。于是把式 (4.1) 在长波边界 $\lambda_{\max}$ 处拆成两项：

$$
\varphi_{\rm Lens}(R,\lambda)
= \underbrace{\varphi(R,\lambda_{\max})}_{\text{基础相位（与 }\lambda\text{ 无关）}}
+ \underbrace{\Delta\varphi(R,\lambda)}_{\text{色散补偿相位（随 }1/\lambda\text{ 线性变）}},
\tag{4.2}
$$

其中

$$
\varphi(R,\lambda_{\max}) = -\frac{2\pi}{\lambda_{\max}}\left(\sqrt{R^{2}+f^{2}}-f\right),
\qquad
\Delta\varphi(R,\lambda) = -2\pi\left(\sqrt{R^{2}+f^{2}}-f\right)\left(\frac{1}{\lambda}-\frac{1}{\lambda_{\max}}\right).
\tag{4.3}
$$

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_achromatic_phase_req.jpg" alt="课件原片：宽带消色差超透镜的相位条件" />
</div>

*课件原片（p.100）：将宽带消色差超透镜（BAML）的相位要求 (1) 拆解为基准轮廓 $\varphi(R,\lambda_{\max})$ 与相对色散增量 $\Delta\varphi(R,\lambda)$ 两项 (2)，后者严格与波数 $1/\lambda$ 呈线性关系*

**这一拆解的绝妙之处在于与式 (2.11) 完美对上了号！** 对比 (4.2) 和 (2.11)：

- **基础相位 $\varphi(R,\lambda_{\max})$** 不依赖工作波长 $\lambda$ —— 直接交给 **PB 几何相位**（只需旋转单元角度 $\alpha(R)=\varphi(R,\lambda_{\max})/2$，一步到位！）；
- **色散补偿相位 $\Delta\varphi(R,\lambda)$** 随波数 $1/\lambda$ 线性增长，而且半径 $R$ 越大需要补偿的斜率（群延迟）越陡 —— 交给单元内部的**共振色散**来精确匹配！

两个自由度（**空间转角 $\alpha$** vs **内部几何尺寸**）彻底**正交解耦**：先挑一个色散斜率匹配 $\Delta\varphi(R,\lambda)$ 的单元，再把它旋转到指定角度补足基准相位 $\varphi(R,\lambda_{\max})$，互不打架！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/fig03_achromatic_phase_decomp.png" alt="图3 宽带消色差超透镜的相位正交分解" />
</div>

*图 3（原创数值绘图）以 $f=50\,\mu\text{m}$、1200–1680 nm 波段为例展示式 (4.2)–(4.3)：**(a)** 蓝底区域为与波长无关的基准相位（由 PB 转角提供），红底区域为随波长变化的色散缺口（由集成共振提供）；**(b)** 不同径向位置 $R$ 处，色散补偿需求与波数 $1/\lambda$ 严格呈直线关系，边缘单元需要更大的线性色散跨度*

### 4.2 集成共振单元（IRU）与实验验证

单个金属纳米棒的共振相位曲线只在窄带内很陡，很难在 1200–1680 nm 这么宽的波段内保持“平滑的线性斜率”。为此，Wang 等人设计了基于**多根耦合金属纳米棒（coupled gold nano-rods）的集成共振单元**（周期 550 nm，Au 纳米棒厚 30 nm，放置在 60 nm $\mathrm{SiO_2}$ 介质层 + Au 反射镜上）：把多个不同共振峰的纳米棒耦合成一个超胞，让相邻共振的相位曲线平滑衔接，在 1200–1680 nm 之间拼接出任意斜率的线性相位补偿 $\Delta\varphi(R,\lambda)$。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_achromatic_coupled_rods.jpg" alt="课件原片：耦合纳米棒集成共振单元的相位响应" />
</div>

*课件原片（p.103）：不同数量、长度与间隙的耦合 Au 纳米棒（550 nm 周期，60 nm $\mathrm{SiO_2}$/Au 反射构型），红线为 RCP→LCP 转换效率，蓝线为在 1200–1680 nm 内定制出的平滑线性相位色散斜率*

实验结果同样漂亮——同一套“PB 基础相位 + IRU 色散补偿”方法同时实现了两类宽带消色差器件：

1. **宽带消色差会聚超透镜（BAML）**：$\text{NA}=0.268$，在 1200、1300、1400、1500、1600、1680 nm 六个波长下（图 d 上排实验、下排仿真），焦斑稳稳钉在同一条焦平面白线上，几乎零焦移！
2. **宽带消色差反常偏折器**：在 1200–1650 nm 连续波段内，左旋圆偏振反射角恒定锁定在 **$22.26^\circ$**，不再像普通 PB 光栅那样随波长散开（常规广义斯涅尔定律 $\sin\theta_r=\lambda/\Gamma$ 本应强烈色散）。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_achromatic_baml_exp.jpg" alt="课件原片：宽带消色差超透镜的实验表征" />
</div>

*课件原片（p.104）：$\text{NA}=0.268$ 反射式 BAML 的光学显微图、SEM 图及 1200–1680 nm 轴向焦斑对比（上排实验、下排数值仿真），所有波长精确聚焦于同一焦平面*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_achromatic_deflector.jpg" alt="课件原片：宽带消色差反常偏折器" />
</div>

*课件原片（p.107）：宽带消色差梯度超表面，用 PB 相位提供 $\lambda_{\max}$ 基础梯度、结构共振补齐 $\Delta\varphi(x,\lambda)$，在 1200–1650 nm 范围内将 LCP 反射角恒定锁定在 $22.26^\circ$*

> **工程代价提醒**：这套金属-介质-金属（MIM）反射式 BAML 的实测效率约 12%，且口径和数值孔径受限于最大可提供的群延迟补偿量 $\Delta\varphi_{\max}$。后来学界把同样的“PB + 群延迟补偿”思路搬到全介质高深宽比纳米柱（如 $\mathrm{TiO_2}$、$\mathrm{GaN}$、$\mathrm{Si}$）上，大幅推高了透射消色差超透镜的效率，但核心物理拆解式 (4.2)–(4.3) 始终未变。

---

## 5. 重要应用器件专题：三维手性螺旋超表面与圆二色超透镜演进

课程的另一大核心板块聚焦**圆偏振探测与中红外手性成像器件**。把课件 p.76–82 和 p.109–131 串在一起，呈现的是一条极其完整、层层递进的**器件演化史**——特别是如何把**三维手性圆二色性（CD）**与 **PB 几何相位聚焦**融为一体，并在四代迭代中把交叉偏振转化效率从 **4.5% 一路推高到 78.5%**。

### 5.1 早期微纳圆偏振器件的探索与局限

传统偏振成像需要在探测器焦平面上集成微偏振片阵列（超像素）。线偏振阵列用亚波长金属线栅已经很成熟，但**同时具备高区分度、宽波段、易集成的圆偏振器件**长期是老大难问题。课件回顾了两项 2009 年的代表性早期探索：

- **阿基米德螺旋等离激元透镜** [Yang, Chen, Nelson & Zhan, *Opt. Lett.* **34**, 3047 (2009)]：在金膜上刻蚀亚波长阿基米德螺旋狭缝，利用自旋-轨道相互作用，使一种圆偏振在出射面中心聚成亮点、相反旋向形成中心暗环。但痛点非常致命：**透过率极低（不超过 5%）**，且能量高度局域在出射面 **$0.8\,\mu\text{m}$ 以内的近场**，极难与常规焦平面探测器耦合。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_spiral_plasmonic_lens.jpg" alt="课件原片：阿基米德螺旋等离激元圆偏振分析器" />
</div>

*课件原片（p.77）：Yang, Chen, Nelson & Zhan (Opt. Lett. 34, 3047–3049, 2009) 提出的阿基米德螺旋等离激元透镜，可区分左右旋圆偏振，但透过率 <5% 且仅限于 $0.8\,\mu\text{m}$ 近场*

- **三维金螺旋光子超材料** [Gansel *et al.*, *Science* **325**, 1513 (2009)]：在介质基底上制备周期性立体的螺旋上升金属金线，类似微波段的螺旋天线原理，在 **4–8 μm** 宽波段实现了极佳的圆偏振选择性透过（与螺旋同旋向的光被布拉格反射，反旋向的光透过）。但缺点同样明显：**三维立体金属电镀工艺复杂、制作成本高**，且只能做纯偏振滤光片，无法直接成像聚焦。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_gold_helix_polarizer.jpg" alt="课件原片：三维金螺旋光子超材料宽带圆偏振片" />
</div>

*课件原片（p.78）：Gansel et al. (Science 325, 1513, 2009) 的三维金螺旋超材料，在 4–8 μm 实现宽带圆偏振滤波，但三维金属螺旋加工难度大、成本高*

### 5.2 第一代：3D 等离激元螺旋面阵列圆二色器件（2016）

针对上述“效率低 / 工艺复杂”的矛盾，苏州大学现代光学技术研究所王钦华教授团队另辟蹊径，提出**三维等离激元螺旋面（Plasmonic Helical Surface）阵列** [Hu *et al.*, *Opt. Express* **24**, 11023 (2016)]：

- **加工工艺大简化**：用德国 Nanoscribe **三维双光子激光直写系统**（典型幅面 $300\,\mu\text{m}\times 300\,\mu\text{m}$，线宽可达 100 nm）先写出聚合物（PMMA/光刻胶）3D 螺旋面骨架，再直接热蒸发/电子束蒸发镀上一层 100 nm 厚的金膜——彻底免去了复杂的立体电镀与牺牲层剥离！
- **工作性能**：在中红外 **3–5 μm** 大气窗口（优化参数 $P=1.5\,\mu\text{m}$、$r=0.75\,\mu\text{m}$、螺距 $L=2\,\mu\text{m}$、$H_{\rm Au}=0.1\,\mu\text{m}$），从能量上高效区分左旋和右旋圆偏振光（透射光谱对比清晰，且“仅螺旋面镀金”与“基底+螺旋面全金属覆盖”两种构型均可工作，后者工艺更简单）。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_helical_surface_cd.jpg" alt="课件原片：3D 等离激元螺旋面阵列圆偏振二色性器件" />
</div>

*课件原片（p.79）：Hu et al. (Optics Express 24, 11023–11032, 2016) 提出的 3D 等离激元螺旋面阵列，在 3–5 μm 中红外波段实现宽带高圆偏振二色性*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_helical_fab_test.jpg" alt="课件原片：3D 螺旋面阵列的制备 SEM 与锁相红外检测系统" />
</div>

*课件原片（p.82）：双光子激光直写 + 镀金制备的 3D 螺旋面阵列 SEM 图，以及配单色仪、斩波器、四分之一波片与锁相放大器（LOCK-IN Amplifier）的中红外透过率测试光路，实测与仿真高度吻合*

### 5.3 第二代：螺旋面 + PB 旋转相位 → 中红外圆二色超透镜 CMCD（2019）

第一代螺旋面阵列还只是一块均匀的“圆偏振滤光片”。2019 年该团队迈出关键一步 [He *et al.*, *Adv. Opt. Mater.* **7**, 1901129 (2019)]：**把 3D 螺旋面阵列和 PB 几何相位合二为一！**

做法非常漂亮：

- **三维螺旋几何**赋予每个单元强烈的圆偏振二色性（在 3–5 μm 中红外，只允许一种手性的圆偏振光高透过，把相反手性的光反射回去）；
- **让每个螺旋面单元按径向坐标旋转不同的方位角 $\theta(r)$**，直接把双曲透镜的相位分布写进透射光束里，一步实现**“圆偏振选通 + 聚焦成像”单片集成**！
- **实验验证亮点**：中红外 3–5 μm 的室温背景热辐射极强，直接拍焦斑会被淹没在噪声里。团队引入**锁相热成像技术（Lock-in Thermography）**，成功在强背景辐射中提取出清晰的圆偏振选择性焦斑。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_cmcd_intro.jpg" alt="课件原片：中红外螺旋面圆二色超透镜 CMCD" />
</div>

*课件原片（p.109）：He et al. (Adv. Opt. Mater. 7, 1901129, 2019) 将 3D 螺旋面与空间方位角旋转结合，在中红外 3–5 μm 首次实验实现集成圆二色性与聚焦成像的 CMCD 超透镜*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_cmcd_phase_design.jpg" alt="课件原片：旋转螺旋面的透反射相位特性与透镜排布" />
</div>

*课件原片（p.111）：单个螺旋面旋转方位角 $\theta$ 时的透射/反射振幅与相位响应（图 a、b），以及 $f=20\,\mu\text{m}$（$\lambda=4\,\mu\text{m}$）圆二色超透镜的相位轮廓与单元旋转排布（图 c、d）*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_cmcd_focusing.jpg" alt="课件原片：CMCD 在 3–5 μm 的宽带手性聚焦效果" />
</div>

*课件原片（p.113）：3–5 μm 宽波段内，CMCD 对 RCP 入射在 3、3.5、4、4.5、5 μm 均清晰聚焦（图 e–i），而对 LCP 入射几乎无透射聚焦（图 j–n）*

但第二代单螺旋面超透镜（CMCD / CMHS）暴露出两个硬伤：**第一，手性匹配构型下的交叉圆偏振转换效率很低，只有约 4.5%**（大部分透射能量留在了不携带 PB 聚焦相位的共偏振分量里）；**第二，一旦螺旋旋向确定，器件手性就被锁死不可逆**。

### 5.4 第三代：嵌套双螺旋面 NDHS —— 干涉增强 10 倍与手性可逆（2021）

怎么在不放弃 3D 螺旋手性的前提下，把交叉偏振效率提上来、还能反转手性？2021 年王晨倩、王钦华在 *Optica* 发表突破性工作 [Wang & Wang, *Optica* **8**, 502 (2021)]，提出**嵌套双螺旋面（Nested Dual Helical Surfaces, NDHS）**：

- **核心结构创新**：把原本单个螺旋面同心劈分成**内、外两个参数独立可调的嵌套螺旋面**，在两者之间引入一个**相对扭转角 $\Psi$**（例如 $\Psi = 75^\circ$）。
- **物理机制（SPP 相长干涉）**：当内外双螺旋面扭转到特定角度时，两个单螺距螺旋面激发的表面等离激元（SPP）发生**相长干涉**，把原本微弱的交叉圆偏振转换效率直接拉高了一个数量级——**从 4.5% 飙升至 45%（×10 倍）**！
- **惊人反直觉效应（手性可逆）**：哪怕内外螺旋面的物理几何旋向（比如都是左旋）完全不变，**仅仅调节两者的相对扭转角 $\Psi$（如正负扭转），就能把整个超透镜的光学手性彻底反转**！

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_ndhs_intro.jpg" alt="课件原片：嵌套双螺旋面干涉增强手性可逆超透镜" />
</div>

*课件原片（p.121）：Wang & Wang (Optica 8, 502–510, 2021) 提出嵌套双螺旋面（NDHS），借由 SPP 相长干涉将交叉偏振效率从 4.5% 提升至 45%，并实现不改螺旋旋向的手性反转*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_ndhs_schematic.jpg" alt="课件原片：NDHS 单元几何与手性聚焦示意" />
</div>

*课件原片（p.122）：NDHS 超透镜结构示意图——每个单元由内外两个半径 $$R_1, R_2$$、高度 $$H_1, H_2$$ 独立可控的镀金螺旋面嵌套而成，相对扭转角 $\Psi$ 控制手性与干涉增强*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_ndhs_efficiency.jpg" alt="课件原片：CMHS 与 75°-NDHS 交叉偏振效率对比" />
</div>

*课件原片（p.123）：在 $\lambda=4\,\mu\text{m}$ 下，75°-NDHS 的交叉圆偏振透射率 $T_{LR}$ 相比传统单螺旋面 CMHS 提升一个数量级，且随整体方位角 $\theta$ 旋转时相位精准线性覆盖 $0$–$2\pi$*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_ndhs_exp_imaging.jpg" alt="课件原片：NDHS 的锁相热成像实验验证" />
</div>

*课件原片（p.127）：基于 1000 帧时序红外图像与锁相处理（Lock-in Tech）实测的 3–5 μm 手性聚焦成像结果：LCP 入射出现锐利亮斑，RCP 入射几乎全暗，实验透射谱与仿真高度吻合*

### 5.5 第四代：正交耦合混合螺旋面 HHS —— 效率跃升至 78.5% 与双向手性反转（2022）

2022 年团队在 *Laser & Photonics Reviews* 上进一步推向极致 [Wang & Wang, *Laser Photonics Rev.* **16**, 2200346 (2022)]，提出**基于正交旋向耦合混合螺旋面（Hybrid Helical Surfaces, HHS）的宽波段双向圆二色超透镜**：

- **结构设计**：把**上半段右旋螺旋面**和**下半段左旋螺旋面**通过一根平面连接条拼接成一个复合单元；
- **效率新纪录**：由于两个正交旋向螺旋面之间强烈的电磁耦合作用，宽波段交叉圆偏振转换效率一举达到 **78.5%**（比传统单螺旋面结构提高约 **20 倍**）！
- **双向手性反转操作**：正反两面看到上下螺旋面的先后顺序恰好颠倒，因此**只需把同一块超透镜简单翻转 $180^\circ$（或反向入射），就能灵活切换成像手性**，在单一超薄器件上实现高效率、宽波段、双向可控的圆偏振成像。

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_hhs_overview.jpg" alt="课件原片：基于正交耦合螺旋面的宽波段圆二色性超透镜" />
</div>

*课件原片（p.130）：Wang & Wang (Laser & Photonics Reviews 16, 2200346, 2022)——正交旋向耦合混合螺旋面（HHS）将交叉极化转换效率提升至 78.5%（比传统结构高 20 倍），翻转 $180^\circ$ 即可切换双向手性成像*

为了看清 HHS 为什么能把交叉圆偏振转换效率从 4.5% 一口气拔高到 78.5%、又为什么翻转 $180^\circ$ 就能反转手性，下面三张补充课件给出了完整的物理机制拆解：

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_hhs_bidirectional_cd.jpg" alt="课件原片：HHS 正向与翻转 180 度后的双向手性反转透射谱" />
</div>

*课件原片（HHS Fig. 2）：正向（Forward）与翻转 $180^\circ$（Flipped-up）后的四分量透射率（$$T_{LL}, T_{LR}, T_{RL}, T_{RR}$$）与 CD 对比——翻转器件后，LCP 与 RCP 的高透射交叉通道精准互换，且相比普通嵌套结构（NHS），交叉偏振通道 $$T_{LR}$$ / $$T_{RL}$$ 占据绝对主导*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_hhs_upper_half_conversion.jpg" alt="课件原片：上半段右旋螺旋面对 LCP 与 RCP 的透反射分量定量拆解" />
</div>

*课件原片（HHS Fig. S3）：单看上半段右旋螺旋面的能量去向——(a) LCP 入射时，反射中 RCP 占 38%、LCP 占 18%，透射中 LCP 20%、RCP 19%；(b) RCP 入射时，透射 RCP 高达 55%，反射 LCP 占 30%*

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_hhs_coupling_mechanism.jpg" alt="课件原片：HHS 上下反旋螺旋面的多轮耦合与偏振转换机理" />
</div>

*课件原片（HHS Fig. 5）：调节上下半段螺旋面的比例参数 $k$（在 $k=50\%$ 处实现最佳耦合）与图 h 的多轮内部反射/偏振转换示意——LCP 先穿过下半段左旋螺旋面，在上半段右旋螺旋面被部分转为 RCP 透射输出，反射回来的光又在上下两段反旋螺旋面构成的“手性法珀腔”内经历第 2 轮、第 3 轮往返转换，把原本浪费掉的反射能量反复泵浦进交叉偏振透射通道*

下面这张实验光路图完整展示了该双向超透镜在 3500、4000、4500 nm 的聚焦实测，也正好引出中红外光学测量里一个极易被忽略的工程核心器件——**斩波器（Chopper）**：

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/slide_hhs_exp_chopper_setup.jpg" alt="课件原片：HHS 双向手性聚焦实验光路（含斩波器 Chopper）与实测焦斑" />
</div>

*课件原片（HHS Fig. 8）：中红外手性聚焦实验装置——SiN 红外光源经闪耀光栅分光、**斩波器（Chopper）**调制、准直器、线偏振片（LP）与四分之一波片（QWP）入射至正向或翻转 $180^\circ$ 的 HHS 超透镜，再经放大镜头 L1/L2 进入红外相机并做锁相提取，3500–4500 nm 宽波段内清晰实现双向手性切换聚焦*

> **实验要点补充：斩波器（Chopper）+ 锁相放大器（Lock-in Amplifier）为什么能“变魔术”一样去除杂散光？**
>
> 中红外光学实验中，斩波器与锁相放大器几乎是标配组合，其抑制背景杂散光的物理机制与适用边界可以概括为以下四点：
> 1. **斩波器干什么**：它本质上是一个由精密电机带动、以固定参考频率 $f_{\rm ref}$（典型几十到几百 Hz）匀速旋转的开孔扇叶轮，把连续光（CW）周期性“切”成已知频率 $f_{\rm ref}$ 的方波调制光，同时输出一路同频同相的电参考信号送给锁相放大器（或红外相机的锁相帧处理程序）。
> 2. **为什么中红外实验尤其离不开它**：在 3–5 μm 中红外波段，室温（~300 K）下的光学平台、镜架、空气甚至镜头和探测器外壳本身都在持续发射黑体热辐射；再加上环境杂散光与探测器暗电流漂移，这些**直流（DC，零频）或缓慢变化的背景噪声**往往比穿过亚毫米超表面样品的微弱有用信号强出好几个数量级，直接拍照或测功率会被彻底淹没。
> 3. **锁相提取（相敏检波）原理**：锁相放大器把探测器总信号 $$V(t)=V_{\rm sig}\cos(2\pi f_{\rm ref} t)+V_{\rm bg}+V_{\rm noise}(t)$$ 乘以同频参考信号 $\cos(2\pi f_{\rm ref} t)$ 后再做长时间低通积分。由三角函数正交性，只有**频率严格等于 $f_{\rm ref}$ 且相位锁定**的有用信号才会积分出稳定的非零直流输出 $\frac{1}{2}V_{\rm sig}$；而**未经斩波的室温热背景 $V_{\rm bg}$、环境杂散光及其他频段的宽带噪声在积分后统统归零**！
> 4. **关键边界矫正**：斩波器 + 锁相剔除的是**“斩波器之后”引入的全部环境杂散光、热背景与电路直流漂移**；如果某种杂散光（例如光源里没滤干净的其他波长光）在**斩波器之前**就已经混进光束并同样被扇叶切成了 $f_{\rm ref}$，锁相放大器是分不出来的——那部分必须靠前置的闪耀光栅单色仪或带通滤光片来剔除。

把这四代器件放在同一张坐标图里，从基础原理探索到高性能工程器件的演进脉络一目了然：

<div style="text-align: center;">
  <img src="/assets/posts_figs/course-metasurface-pb-phase/fig04_chiral_metalens_evolution.png" alt="图4 中红外三维手性螺旋面超表面器件的效率突破与功能演进" />
</div>

*图 4（原创汇总）**(a)** 苏州大学团队三代中红外 3D 螺旋面圆二色超透镜的交叉圆偏振转换效率跃升（4.5% → 45% → 78.5%）；**(b)** 从 2009 年早期近场螺旋光阑/三维金螺旋到 2022 年双向混合螺旋面超透镜的完整技术路线*

---

## 6. 三种相位调控机制全景对比

学完《超表面》系列前三讲，我们在超表面里已经见齐了全部三大相位调控机制。把它们摆在一张表里对比，以后看到任何一篇超表面论文都能秒级定位它的技术路线：

| 维度 | 共振突变相位（第一、二讲） | 传播 / 波导相位（常规介质柱） | **PB 几何相位（本讲核心）** |
|---|---|---|---|
| **代表单元** | V 形金天线、金属膜矩形环缝 | 不同直径/高深宽比介质纳米柱 | 空间旋转的各向异性半波片（硅纳米鳍/螺旋面） |
| **物理来源** | 局域等离激元/米氏共振相位跳变 | 有效折射率 $$n_{\rm eff}(D)\cdot k_0 H$$ 累积 | 偏振态沿庞加莱球演化的几何立体角 $\Omega/2$ |
| **调控旋钮** | 臂长 $h$、夹角 $\Delta$、缝宽 $W$ | 单元截面宽度/半径 $D$ | **单元空间旋转角 $\theta$（$\alpha$）** |
| **相位公式** | 依赖共振曲线查表 | $$\Phi = k_0 n_{\rm eff}(D) H$$ | $\Phi_{\rm PB} = \pm 2\theta$（严格线性） |
| **振幅均匀性** | 差（共振处振幅剧烈起伏） | 较好 | **极佳（所有单元几何尺寸完全相同）** |
| **相位色散性** | 强色散 | 随 $1/\lambda$ 色散 | **相位值本身与波长无关（仅转换效率随 $\lambda$ 变）** |
| **偏振依赖性** | 依赖线偏振/交叉偏振 | 圆对称柱可做到偏振无关 | **必须圆偏振入射，且 LCP/RCP 相位反号（自旋锁定）** |
| **典型组合玩法** | — | 与 PB 相位叠加实现独立双通道全息 | **PB（基础相位）+ 共振/传播（色散补偿）= 宽带消色差** |

---

## 7. 公式速查表

| # | 公式 | 名称与物理意义 | 出处 |
|---|---|---|---|
| 1 | $$\mathbf{E}_{\rm LCP}=\dfrac{1}{\sqrt{2}}\begin{bmatrix}1\\ i\end{bmatrix},\quad \mathbf{E}_{\rm RCP}=\dfrac{1}{\sqrt{2}}\begin{bmatrix}1\\ -i\end{bmatrix}$$ | 左右旋圆偏振归一化琼斯矢量 | (2.1) |
| 2 | $$T^{\alpha}=R(-\alpha)\,T\,R(\alpha),\quad T=\mathrm{diag}(t_{xx},t_{yy})$$ | 旋转角 $\alpha$ 的无手性单元琼斯矩阵 | (2.3) |
| 3 | $$R(\alpha)\begin{bmatrix}1\\ \pm i\end{bmatrix}=e^{\pm i\alpha}\begin{bmatrix}1\\ \pm i\end{bmatrix}$$ | 圆偏振态是旋转算符的本征态 | (2.6) |
| 4 | $$\mathbf{E}_{\rm out}=\dfrac{t_{xx}+t_{yy}}{2}\mathbf{E}_{\rm LCP}+\dfrac{t_{xx}-t_{yy}}{2}e^{i2\alpha}\mathbf{E}_{\rm RCP}$$ | **PB 相位琼斯核心式（LCP 入射；修正课件笔误）** | (2.8) |
| 5 | $$\mathbf{E}_{\rm out}=\dfrac{t_{xx}+t_{yy}}{2}\mathbf{E}_{\rm RCP}+\dfrac{t_{xx}-t_{yy}}{2}e^{-i2\alpha}\mathbf{E}_{\rm LCP}$$ | PB 相位琼斯核心式（RCP 入射，相位反号） | (2.9) |
| 6 | $$\eta_{\rm co}=\cos^{2}(\delta/2),\quad \eta_{\rm cross}=\sin^{2}(\delta/2)$$ | 无损单元共/交叉偏振效率（$\delta=\pi$ 时 100% 转换） | (2.10) |
| 7 | $\Phi_{\rm total}=\bar\phi(x,y;\lambda)\pm 2\alpha(x,y)$ | 动态相位与 PB 几何相位的正交解耦 | (2.11) |
| 8 | $\Phi_{\rm PB}=\pm\Omega/2=\pm 2\theta$ | 庞加莱球立体角公式（$\Omega=4\theta$） | (2.12)–(2.14) |
| 9 | $$\varphi_{\rm Lens}(R,\lambda)=\varphi(R,\lambda_{\max})+\Delta\varphi(R,\lambda)$$ | **宽带消色差超透镜相位拆解** | (4.2) |
| 10 | $\Delta\varphi(R,\lambda)=-2\pi\bigl(\sqrt{R^{2}+f^{2}}-f\bigr)\!\left(\dfrac{1}{\lambda}-\dfrac{1}{\lambda_{\max}}\right)$ | 消色差所需的线性波数色散补偿 | (4.3) |

---

## 8. 自检题

**1. 一句话大白话解释：为什么半波片转 $\theta$ 角，出射圆偏振光的相位变化是 $2\theta$ 而不是 $\theta$？**
<details><summary>答案</summary>
半波片把垂直快轴的分量反向（加 $\pi$），几何上就是关于快轴做“照镜子”。镜面旋转 $\theta$ 角，入射偏振矢量的镜像就会转过 $2\theta$ 角。对匀速旋转的圆偏振光来说，照镜子会反转旋向（LCP↔RCP），同时让同一时刻的指针位置超前或滞后 $2\theta$——在波动光学里，这等价于附加了 $\pm 2\theta$ 的相位。
</details>

**2. 课件第 91 页式 (2-36) 把交叉偏振项系数写成了 $$(t_{xx}+t_{yy})$$，怎么快速看出这里一定印错了？**
<details><summary>答案</summary>
代入最简单的极限：如果单元是各向同性玻璃（$t_{xx}=t_{yy}$），旋转它不可能产生任何偏振转换，交叉偏振项必须为零；而若单元是理想半波片（$t_{yy}=-t_{xx}$），共偏振残留必须为零、交叉偏振必须达到最大。只有把第二项写成 $(t_{xx}-t_{yy})$ 才同时满足这两个物理极限。
</details>

**3. 既然 PB 相位 $\Phi_{\rm PB}=\pm 2\alpha$ 与波长无关，为什么一块纯 PB 超透镜照射白光时仍然有严重色差？**
<details><summary>答案</summary>
恰恰是因为它“与波长无关”！理想无色差聚焦所需的相位 $\varphi_{\rm Lens}(R,\lambda)=-\frac{2\pi}{\lambda}(\sqrt{R^2+f^2}-f)$ 必须随 $1/\lambda$ 变化；纯 PB 超透镜在不同波长下给出的相位分布一成不变，导致不同波长满足不同的焦距条件（近似 $f(\lambda)\propto 1/\lambda$），反而产生剧烈的负色差。此外，偏离半波片设计波长还会使交叉偏振效率 $\sin^2(\delta/2)$ 下降、0 级未聚焦光增强。
</details>

**4. 在 Wang 等人（*Nat. Commun.* 2017）的宽带消色差超透镜中，PB 相位和耦合纳米棒共振各自负责什么？**
<details><summary>答案</summary>
两者正交分工：PB 相位通过单元空间转角提供与波长无关的基础相位轮廓 $\varphi(R,\lambda_{\max})$；耦合纳米棒集成共振单元（IRU）通过几何尺寸与耦合提供随 $1/\lambda$ 线性变化的色散补偿相位 $\Delta\varphi(R,\lambda)$。这样既能保证聚焦所需的大范围基础相位，又能让各波长同步收敛到同一个焦面。
</details>

**5. 同样一块 PB 硅基超透镜，如果对左旋圆偏振（LCP）是焦距为 $+f$ 的凸透镜，换成右旋圆偏振（RCP）入射会怎样？**
<details><summary>答案</summary>
会变成焦距为 $-f$ 的发散凹透镜！因为式 (2.8) 与 (2.9) 表明 LCP 与 RCP 感受到的 PB 相位恰好反号（$+2\alpha$ vs $-2\alpha$），原本向内凹的双曲会聚波前会翻成向外凸的发散球面波。
</details>

**6. 中红外 3D 螺旋面圆二色超透镜从第二代（CMCD）到第三代（NDHS）再到第四代（HHS），各自解决了什么核心瓶颈？**
<details><summary>答案</summary>
第二代单螺旋面（CMCD，2019）首次把圆二色滤波与 PB 聚焦成像集成在一片器件上，但交叉偏振效率仅 4.5% 且手性固定；第三代嵌套双螺旋面（NDHS，2021）靠内外螺旋面 SPP 相长干涉把效率提升 10 倍至 45%，且仅调相对扭转角 $\Psi$ 就能反转手性；第四代正交耦合混合螺旋面（HHS，2022）用上下反旋螺旋面强耦合把效率进一步推高到 78.5%（提高 ~20 倍），翻转 $180^\circ$ 即可实现双向手性反转成像。
</details>

---

## 9. 参考文献

1. **Pancharatnam, S.** Generalized theory of interference, and its applications. *Proc. Indian Acad. Sci. A* **44**, 247–262 (1956).
2. **Berry, M. V.** The adiabatic phase and Pancharatnam's phase for polarized light. *J. Mod. Opt.* **34**, 1401–1407 (1987).
3. **West, P. R.** *et al.* Searching for better plasmonic materials. *Laser & Photonics Reviews* **4**, 795–808 (2010). DOI: `10.1002/lpor.200900055`.
4. **Lin, D., Fan, P., Hasman, E. & Brongersma, M. L.** Dielectric gradient metasurface optical elements. *Science* **345**, 298–302 (2014). DOI: `10.1126/science.1253213`.
5. **Wang, S.** *et al.* Broadband achromatic optical metasurface devices. *Nature Communications* **8**, 187 (2017). DOI: `10.1038/s41467-017-00166-7`.
6. **Yang, S., Chen, W., Nelson, R. L. & Zhan, Q.** Miniature circular polarization analyzer with spiral plasmonic lens. *Optics Letters* **34**(20), 3047–3049 (2009). DOI: `10.1364/OL.34.003047`.
7. **Gansel, J. K.** *et al.* Gold helix photonic metamaterial as broadband circular polarizer. *Science* **325**, 1513–1515 (2009). DOI: `10.1126/science.1177031`.
8. **Hu, J., Zhao, X., Li, R., Zhu, A., Chen, L., Lin, Y., Cao, B., Zhu, X. & Wang, C.** Broadband circularly polarizing dichroism with high efficient plasmonic helical surface. *Optics Express* **24**(10), 11023–11032 (2016).
9. **He, C., Sun, T., Guo, J., Cao, M., Xia, J., Hu, J., Yan, Y. & Wang, C.** Chiral metalens of circular polarization dichroism with helical surface arrays in mid-infrared region. *Advanced Optical Materials* **7**(18), 1901129 (2019). DOI: `10.1002/adom.201901129`.
10. **Wang, C. & Wang, C.** Interference-enhanced chirality-reversible dichroism metalens imaging using nested dual helical surfaces. *Optica* **8**(4), 502–510 (2021). DOI: `10.1364/OPTICA.418128`.
11. **Wang, C. & Wang, C.** Chirality-reversed bidirectional high-efficiency dichroic metalens based on hybrid helical surfaces. *Laser & Photonics Reviews* **16**(12), 2200346 (2022).

---

## 附录：与系列其他笔记的接口

| 内容 | 在哪篇 |
|---|---|
| 突变相位、V 形天线、广义斯涅尔定律、常规波片与琼斯矩阵基础 | 《[超表面（一）](/learning/2026/11/24/course-metasurface-generalized-snell.html)》§1–§6 |
| 超透镜完整相位公式 (2.4)、锥形镜与贝塞尔光束、涡旋片、圆二色性 $g$ 因子 | 《[超表面（二）](/learning/2026/12/01/course-metasurface-planar-optics.html)》§2–§6 |
| 单个颗粒的局域表面等离激元（LSP）共振与损耗根源 | 《[LSP 笔记](/learning/2026/11/10/course-LSP-localized-plasmon.html)》§5–§7 |
| 传播型 SPP（理解 NDHS 嵌套双螺旋面间的 SPP 相长干涉） | 《[SPPs 笔记](/learning/2026/10/27/course-SPP-plasmonics.html)》 |
| 相位、波矢、倏逝波与电磁边界条件 | 《[预备知识](/learning/2026/11/17/basics-electromagnetics-for-plasmonics.html)》 |
| **第四讲：全介质米氏共振、全斯托克斯成像与连续域束缚态（BIC）** | 《[超表面（四）](/learning/2026/12/29/course-metasurface-mie-stokes-bic.html)》 |

---

> **下一篇**：《[超表面（四）：全介质米氏共振、全斯托克斯成像与连续域束缚态（BIC）](/learning/2026/12/29/course-metasurface-mie-stokes-bic.html)》——从高折射率全介质米氏共振与耦合完美吸收出发，系统讲透 CD vs ER 指标陷阱、全斯托克斯偏振成像与玻璃布儒斯特角效应，并用一张“光线（Light Line）”图打通 SPP、导模共振（GMR）与连续域束缚态（BIC）。
