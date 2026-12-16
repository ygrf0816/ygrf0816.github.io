---
layout: post
title: "[论文阅读] 自由形状模式工程超表面：近场伴随拓扑优化与 Neuroshaper 边界精修"
date: 2026-12-16 15:20:00 +0800
categories: Learning
mathjax: true
type: 论文阅读
tags: [机器学习设计, 超表面与超材料]
keywords: [非局域超表面, 准BIC, 品质因子Q, 伴随法, 拓扑优化, Neuroshaper, 神经水平集, 逆设计]
summary: "非 BIC 方向视角精读 Nano Letters 2026（并联动精读 Neuroshaper 原论文 npj Comput. Mater. 2025）：从物理直觉讲透 BIC/准 BIC 与 Q 值，完整梳理两阶段核心算法流程，拆解“近场单点探针 + 洛伦兹互易伴随梯度 + 双曲正切投影”与“多分辨率哈希查找表 + 小 MLP 神经水平集”的底层细节，并探讨如何与三维电磁场降维代理模型互补结合。"
cover: /assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/figS3.png
---

# [论文阅读] 自由形状模式工程超表面：近场伴随拓扑优化与 Neuroshaper 边界精修

> **一句话概括**：过去做超表面逆设计，目标几乎都是“远场光谱/波前”；做高 $Q$（品质因子，Quality factor）非局域准 BIC（连续谱中的束缚态，Bound States in the Continuum）超表面，又严重依赖“对称模板 + 微扰参数扫描”。这篇由 Andrea Alù、Jonathan A. Fan 与 You Zhou 团队联合发表在 *Nano Letters* (2026) 的工作反其道而行之——**直接以近场电磁模式为优化目标**，通过“**伴随法密度拓扑优化（Stage 1）+ Neuroshaper 神经水平集边界精修（Stage 2）**”，全自动“长”出摆脱对称性束缚的偶然 BIC、纯净高阶四极子、双波长复用及平面手性超表面，并完成电子束光刻（Electron Beam Lithography, EBL）+ 反应离子刻蚀（Reactive Ion Etching, RIE）加工实测。

---

## 基本信息

| 项目 | 内容 |
|---|---|
| **主读论文** | *Freeform Mode-Engineered Metasurfaces*，*Nano Letters*, 2026, 26 (11), 3752–3759（DOI: `10.1021/acs.nanolett.5c06075`） |
| **关联精读** | *Shaping freeform nanophotonic devices with geometric neural parameterization*（Neuroshaper 原论文），*npj Computational Materials*, 2025, 11:259（DOI: `10.1038/s41524-025-01752-w`） |
| **作者团队** | Zhongjun Jiang（一作）, Tianxiang Dai（Neuroshaper 一作）, Shuwei Guo, Soyaib H. Sohag, Yixuan Shao, Chenkai Mao, **Andrea Alù**（通讯）, **Jonathan A. Fan**（通讯）, **You Zhou**（通讯） |
| **机构** | UNC Charlotte；Stanford University；CUNY Advanced Science Research Center |
| **时间线** | 收稿 2025-12-02 → 修订 2026-02-12 → 接受 2026-03-03 → 发表 2026-03-10 |
| **关键词** | 非局域超表面（nonlocal metasurfaces）、拓扑优化（topology optimization）、高 $Q$ 纳米光子学、手性（chirality）、米氏共振（Mie resonance） |
| **开源生态** | 论文及 Neuroshaper 源码暂未独立公开；底层时域有限差分（FDTD）与伴随法基于开源 **Meep**，多极子分解基于开源 MATLAB 工具箱 **MENP** |

---

## 目录

1. [先补物理基础：BIC、品质因子 $Q$ 与近场 FoM 到底是什么](#1-先补物理基础bic品质因子-q-与近场-fom-到底是什么)
2. [核心算法全貌：两阶段混合逆设计流程与 Stage 1 深度拆解](#2-核心算法全貌两阶段混合逆设计流程与-stage-1-深度拆解)
3. [深入拆解 Stage 2：Neuroshaper 神经水平集（联动 npj 2025 原论文）](#3-深入拆解-stage-2neuroshaper-神经水平集联动-npj-2025-原论文)
4. [能力验证：从偶然 BIC 到高阶四极子、多波长与平面手性实测](#4-能力验证从偶然-bic-到高阶四极子多波长与平面手性实测)
5. [结构可加工性与实验误差分析](#5-结构可加工性与实验误差分析)
6. [思考与启发：与三维电磁场降维代理模型的互补接口](#6-思考与启发与三维电磁场降维代理模型的互补接口)

---

## 常用缩写与记号约定

| 缩写 / 记号 | 英文全称与中文释义 |
|---|---|
| **BIC / quasi-BIC** | Bound States in the Continuum / 连续谱中的束缚态（及准 BIC） |
| **FoM** / $$F(\mathbf{E},\mathbf{H})$$ | Figure of Merit / 优值函数（目标函数），衡量近场模式强弱的标量打分 |
| **AVM** | Adjoint Variables Method / 伴随变量法（用 2 次仿真算全图梯度） |
| **FDTD** | Finite-Difference Time-Domain / 时域有限差分电磁仿真方法 |
| **ED / MD** | Electric Dipole（电偶极子）/ Magnetic Dipole（磁偶极子） |
| **EQ / MQ** | Electric Quadrupole（电四极子）/ Magnetic Quadrupole（磁四极子） |
| **TD** | Toroidal Dipole（环偶极子） |
| **LCP / RCP / CD** | 左旋圆偏振（Left-handed Circularly Polarized）/ 右旋圆偏振（Right-handed Circularly Polarized）/ 圆二色性（Circular Dichroism） |
| **EBL / RIE** | Electron Beam Lithography（电子束光刻）/ Reactive Ion Etching（反应离子刻蚀） |
| **MLP / BCE / SDF** | Multi-Layer Perceptron（多层感知机）/ Binary Cross-Entropy（二元交叉熵）/ Signed Distance Function（有向距离场） |
| $Q$ | 品质因子（Quality factor），$$Q = \omega_0/(2\gamma) = \lambda_0/\Delta\lambda$$ |
| $$\rho, \bar{\rho}, \beta$$ | 连续材料密度（$$\rho \in [0,1]$$，0=空气，1=硅）、滤波投影后密度场 $$\bar{\rho}$$、双曲正切投影陡度参数 $$\beta$$ |
| $$\mathbf{E}_{\text{fwd}}, \mathbf{E}_{\text{adj}}$$ | 前向仿真（远场平面波激发）与伴随仿真（近场点偶极子激发）的复电场 |
| $$F_\theta(x,y)$$ | Neuroshaper 神经水平集函数，参数 $$\theta = (\phi, \omega)$$ 包含多分辨率哈希查找表与小 MLP 权重 |

---

## 1. 先补物理基础：BIC、品质因子 $Q$ 与近场 FoM 到底是什么

如果不做 BIC 方向，直接读这篇论文最容易被几个高频物理术语劝退。先把它们翻译成最直观的物理图景：

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/fig1.png" alt="Fig. 1 近场模式工程逆向设计框架" />
</div>

*Fig. 1：文章总览：先定义目标近场光学模式（模式类型、波长、Q 值），再通过近场拓扑优化自动“长”出自由形状硅基超表面。*

### 1.1 什么是 BIC 与准 BIC（quasi-BIC）？
- 把纳米硅块想象成一个“光音叉”。普通共振被激发后，能量很快向空气中辐射散失，远场光谱上表现为很宽的峰/谷（低 $Q$）。
- **理想 BIC（连续谱中的束缚态）**：虽然周围是允许光自由传播的空气（辐射连续谱），但结构内部不同区域的辐射在远场**刚好完全相消干涉**，导致光被死死锁在结构里零泄漏（$$Q \to \infty$$），你在远场反而“看不见”它。
- **准 BIC（quasi-BIC）**：人为把这种“完美相消”微微打破一点点，留出一丝极弱的漏光通道。这样外部入射光既能耦合进去，又能把能量高度聚集在近场，在远场透射谱上呈现为**极尖锐的窄带 Fano 共振谷**。
- **对称保护 BIC vs 偶然 BIC（Accidental BIC）**：
  - 传统做法几乎都靠**对称保护 BIC**：先选一个高度对称的模板（如正圆环、双棒），再手动加微小扰动（偏心、倾斜）并扫参。缺点是**严重依赖对称性，且通常只适用于正入射**；
  - 本文主打**偶然 BIC**：几何形状**完全不需要对称**，纯靠自由形状微调，让单元内部各处的切向电场矢量总和精确相消（$$\sum E_\parallel(x,y) \approx 0$$），从而“碰巧”把远场辐射压掉。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/figS5.png" alt="SI Fig. S5 偶然 BIC 与对称保护 BIC 近场矢量对比" />
</div>

*SI Fig. S5：偶然 BIC（a）与对称保护 BIC（b）的近场分布对比——偶然 BIC 的局部电场矢量看起来并不规则，但全单元矢量求和依然实现精确相消 $$\sum E_\parallel \approx 0$$。*

### 1.2 品质因子 $Q$ 与近场单点 FoM 为什么等价？
品质因子 $Q$ 有两种等价定义：
$$
Q = 2\pi \frac{\text{谐振腔内储存的总能量}}{\text{每个光周期损耗（辐射+吸收）的能量}} = \frac{\omega_0}{2\gamma} = \frac{\lambda_0}{\Delta\lambda}
$$
其中 $$\lambda_0$$ 是共振中心波长，$$\Delta\lambda$$ 是共振峰/谷的半高全宽（Full Width at Half Maximum, FWHM）。例如在 $$1500\text{ nm}$$ 处，线宽窄到 $$0.15\text{ nm}$$ 即对应 $Q = 10^4$。

对于无损耗、临界耦合的单模谐振体系，局域近场能量增强与 $Q$ 值成正比：
$$
Q \propto \lvert \mathbf{E}_{\text{loc}} \rvert^2 \quad (\text{本文中 } Q \propto \lvert H_z \rvert^2)
$$
这就解释了本文最巧妙的简化：**最大化近场探针点处的磁场强度 $$\lvert H_z \rvert^2$$，本质上就是在拉高 $Q$ 值！**

### 1.3 只盯一个点不会长出杂乱模式吗？——两条关键物理约束
按理说，想要纯净的垂直磁偶极子（$$m_z$$），应该计算三维近场与目标模式的空间重叠积分。作者发现直接优化单元中心**单点场强**也能稳定长出 100% 纯净单模，前提是加了两条物理约束：
1. **压薄硅膜厚度**（$$150\text{ nm} \approx \lambda/10$$）：物理上截断高阶多极子，使结构天然倾向支持基础米氏偶极模；
2. **单元边界强制留一圈空气隔离带（Air padding）**：如果不留空气隔离带，相邻周期的硅块会连成一片，激发跨单元导波与杂散磁四极子（MQ）模式（见下图 SI Fig. S2）。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/figS2.png" alt="SI Fig. S2 空气隔离带的作用" />
</div>

*SI Fig. S2：(a) 单元四周设置空气隔离带；(b) 无隔离带时相邻硅块连通，右侧多极子散射截面分解显示在目标 **MD**（磁偶极子，红线）旁混入了强烈的杂散 **MQ**（磁四极子，蓝线）峰。图中全部缩写含义：**MD** = 磁偶极子（Magnetic Dipole）、**MQ** = 磁四极子（Magnetic Quadrupole）、**ED** = 电偶极子（Electric Dipole）、**EQ** = 电四极子（Electric Quadrupole）、**TD** = 环偶极子（Toroidal Dipole）。*

---

## 2. 核心算法全貌：两阶段混合逆设计流程与 Stage 1 深度拆解

### 2.1 先看全局：两阶段混合逆设计完整流程（SI Section 3 & Fig. S3）

整篇文章的逆设计框架由**两个串联的优化循环**组成（见下图 SI Fig. S3）：左侧黄色循环是 **Stage 1 基于伴随法（AVM）的密度拓扑优化**，负责在像素网格上快速探索大拓扑；右侧绿色循环是 **Stage 2 基于 Neuroshaper 的高分辨率边界优化**，负责突破像素分辨率限制、平滑边界并精准推高 $Q$ 值。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/figS3.png" alt="SI Fig. S3 两阶段混合优化完整流程图" />
</div>

*SI Fig. S3：两阶段混合逆设计完整流程图——左（黄色循环）为 Stage 1 密度拓扑优化；右（绿色循环）为 Stage 2 Neuroshaper 边界精修。*

**Stage 1：基于伴随法（AVM）的密度拓扑优化（黄色循环，共 6 步）**
1. **灰度初始化**：在周期单元的二维像素网格上给定初始连续材料密度 $$\rho \in [0, 1]$$（$0$ 为空气，$1$ 为硅 $$n_{\text{Si}} = 3.5$$；例如均匀灰度 $0.2$ 或随机初值）。
2. **空间滤波与双曲正切投影**：对 $$\rho$$ 先做空间平滑滤波，再通过双曲正切（$$\tanh$$）投影公式映射得到实际送入仿真器的密度分布 $$\bar{\rho}$$。
3. **前向 FDTD 仿真**：把 $$\bar{\rho}$$ 送入开源电磁求解器 **Meep**，在远场打入平面波，算出工作态前向电场 $$\mathbf{E}_{\text{fwd}}$$ 以及近场探针点处的目标函数值 $$F(\mathbf{E},\mathbf{H})$$。
4. **伴随 FDTD 仿真**：在同一结构上撤掉远场平面波，改为在近场目标探针点放置伴随偶极子源 $$(\mathbf{P}, \mathbf{M})$$，算出反向传播的伴随电场 $$\mathbf{E}_{\text{adj}}$$。
5. **计算全图梯度并更新**：将前向场与伴随场逐点点乘并取实部 $$2\operatorname{Re}(\mathbf{E}_{\text{fwd}} \cdot \mathbf{E}_{\text{adj}})$$，再经链式法则 $$\frac{\partial F}{\partial \bar{\rho}}\cdot\frac{\partial \bar{\rho}}{\partial \rho}$$ 传回 $$\rho$$，用基础局部梯度下降更新每个像素值。
6. **迭代收敛**：随着迭代推进逐步增大投影陡度参数 $$\beta$$，直到达到最大步数（约 150 步）或二值化程度达 99%，输出一个受限于像素分辨率的**低清拓扑设计 $f(N)$**。

**Stage 2：基于 Neuroshaper 的高分辨率边界优化（绿色循环，共 4 步）**
1. **构建神经水平集**：用“多分辨率哈希查找表（Lookup Table）+ 小型多层感知机（MLP）”构建连续解析函数 $$F_\theta(x, y)$$，以 $$F_\theta = 0$$ 的零等高线表达无限分辨率的光滑边界。
2. **双目标在线拟合初始化**：以 Stage 1 输出的低清图 $f(N)$ 为监督目标，同时优化**边界相似度损失（BCE）**和**几何制造约束惩罚 $$L_2'(M)$$（最小特征尺寸 + 曲率约束）**，现场拟合参数 $$\theta$$，得到既保留拓扑又光滑可加工的高清初始结构 $$M(\theta)$$。
3. **联合梯度精修边界**：抛开 $f(N)$，将 $$M(\theta)$$ 送入 FDTD 跑前向 + 伴随仿真，计算总目标 $$L'(M) = L_1(\text{近场光学 FoM}) + L_2'(\text{几何约束})$$ 的梯度。
4. **反传更新 $$\theta$$ 精控 $Q$ 值**：经链式法则 $$\frac{\partial L'}{\partial \theta} \approx \frac{\partial L'}{\partial M}\frac{\partial P}{\partial \theta}$$ 直接更新查找表与 MLP 权重 $$\theta$$，以亚纳米级精度微调边界，从而平滑调控目标模式与自由空间的耦合强弱，实现 $Q$ 值的精准控制。

---

### 2.2 讲透 Stage 1 最核心的 4 个“为什么”

看懂流程之后，下面把 Stage 1 最容易让人犯迷糊的 4 个底层问题逐一拆透：

#### ① 为什么用连续灰度 $$\rho \in [0,1]$$ + 空间滤波 + $$\tanh$$ 投影？
- **连续灰度**：如果每个像素只能取 $0$（空气）或 $1$（硅），函数不连续、无法求导。因此先允许每个像素取 $[0,1]$ 之间的“灰色过渡材料”，方便用梯度下降演进拓扑。
- **空间滤波（Spatial Filtering）**：本质是局部平滑卷积（拿固定半径圆盘扫过灰度图取邻域加权平均），目的是消除单像素噪点和“棋盘格”数值伪影，确保基本特征尺寸。
- **双曲正切投影（$$\tanh$$ Projection）**：
  $$
  \bar{\rho} = \frac{\tanh(\beta/2) + \tanh\!\big(\beta(k\rho - 1/2)\big)}{2\tanh(\beta/2)}
  $$
  - **迭代初期（$$\beta$$ 很小）**：$$\tanh$$ 落在近线性区，优化器推多少，实际结构 $$\bar{\rho}$$ 就平滑变多少，方便大刀阔斧找拓扑；
  - **迭代后期（人为逐步增大 $$\beta$$）**：曲线越来越陡，最终落入 $0$ 和 $1$ 的水平饱和区，把大于 $0.5$ 的压成纯硅、小于 $0.5$ 的压成纯空气，实现**全程可微的 99% 二值化**。

#### ② 两次独立 FDTD 仿真分别算什么？
注意：**不是把两束光同时打进去**，而是在同一结构上跑两次完全独立的线性仿真：
1. **前向仿真**：远场平面波入射（模拟工作态），算出全空间工作电场 $$\mathbf{E}_{\text{fwd}}$$ 以及**近场探针点 $$\mathbf{r}_0$$** 处的目标函数值 $F$（注意：优化目标算的是**近场探针**，不是远场透射谱）；
2. **伴随仿真**：撤掉平面波，在近场探针点 $$\mathbf{r}_0$$ 放一个伴随偶极子测试源，算出反向传播的伴随电场 $$\mathbf{E}_{\text{adj}}$$。

#### ③ 为什么伴随源恰好是“点偶极子”？
- **什么是偶极子**：电偶极子可看作一对原地高频振荡的正负电荷（微型天线），磁偶极子可看作微型高频闭合电流环（小线圈）。
- **数学必然性**：伴随法规定伴随源为 $$\mathbf{P} = \partial F/\partial \mathbf{E}$$、$$\mathbf{M} = -(1/\mu_0)(\partial F/\partial \mathbf{H})$$。因为目标函数 $F$ 只依赖空间中**单个固定点 $$\mathbf{r}_0$$** 的场分量，偏导数在空间其余各处全为 $0$，只在 $$\mathbf{r}_0$$ 处非零——**集中在单点、具有特定方向的振荡电流/磁流源，物理上正是点偶极子**！

#### ④ 为什么两场“点乘取实部”就是全图每个像素的灵敏度？
- **点乘的物理直觉（洛伦兹互易定理）**：假设我们在像素 $$\mathbf{r}$$ 处把硅密度偷偷增加一丁点 $$\delta\varepsilon(\mathbf{r})$$：
  1. 在工作光照射下，这一点多出来的硅会被前向场 $$\mathbf{E}_{\text{fwd}}(\mathbf{r})$$ 极化，变成一个微小次级散射源；
  2. 这个散射源发出的波传回目标探针点 $$\mathbf{r}_0$$ 的效率，由**洛伦兹互易定理**严格等于“从 $$\mathbf{r}_0$$ 放偶极子发波传回像素 $$\mathbf{r}$$ 的场强 $$\mathbf{E}_{\text{adj}}(\mathbf{r})$$”；
  3. 因此，修改像素 $$\mathbf{r}$$ 对目标的贡献 = **“工作光在这激发有多强” × “这里传回目标点有多顺畅”** = $$\mathbf{E}_{\text{fwd}}(\mathbf{r})\cdot\mathbf{E}_{\text{adj}}(\mathbf{r})$$。
- **为什么取实部（$$2\operatorname{Re}(\cdot)$$）**：频域场是复数，而目标函数 $$\lvert H_z \rvert^2 = H_z H_z^{\ast}$$ 是**实数**；对实数目标求复数微分时，共轭项相加 $$z + z^{\ast} = 2\operatorname{Re}(z)$$，虚部自然抵消。

---

## 3. 深入拆解 Stage 2：Neuroshaper 神经水平集（联动 npj 2025 原论文）

### 3.1 为什么 Stage 1 结束后还必须做 Stage 2？
高 $Q$ 共振对结构边界**几纳米的微小位移**极其敏感。Stage 1 受限于固定像素网格，边界只能按整像素跳变，既容易产生锯齿，又很难把 $Q$ 值平滑地从几百推到 $10^4$。

### 3.2 像“超分辨网络”吗？——本质区别与精确架构
结合 Neuroshaper 原论文（Dai *et al.*, *npj Computational Materials* 2025, 11:259）来看，它表面上很像超分辨网络——确实能从连续函数采样出超高分辨率 $$M_1$$（如 $$240\times 240$$，拿来精确计算最小线宽和曲率约束），再经可微平均池化（实现亚像素平均 sub-pixel averaging，消除阶梯误差）降采样成低分辨率 $$M_2$$（如 $$60\times 60$$，送入 FDTD 仿真）。

但**本质与传统超分辨网络完全不同**：
- 传统超分辨网络是**拿海量低清-高清图预训练好的预测模型**；
- **Neuroshaper 没有任何预训练数据集**！它是一个**单器件专属的可微几何参数化器（Differentiable Geometric Parameterization）**——借用了图形学 Instant-NGP（隐式神经表示）的思想，输入二维坐标 $(x,y)$，直接输出连续水平集高度值 $$F_\theta(x,y) = \mathcal{N}_\omega(\mathcal{H}_\phi(x,y))$$，现场现训、边优化边更新。

其内部精确架构（来自 *npj Comput. Mater.* 2025 Methods 节）非常轻量：
1. **多分辨率哈希查找表 $$\mathcal{H}_\phi$$**：共 $L = 10$ 层从粗到细的二维网格（最粗 $$N_{\min} = 4$$，逐层几何倍率 $b = 1.5$），每层维护一张大小 $T = 2^{10} = 1024$、特征维度 $P = 4$ 的**纯随机初始化可训练特征表**。任意小数坐标 $(x,y)$ 在每层网格内找周围 4 个顶点双线性插值，再将 10 层特征拼接（粗网格管全局轮廓，细网格管局部锐利边界）。
2. **极小 MLP $$\mathcal{N}_\omega$$**：仅 3 层无偏置全连接 `[128, 64, 64]`，激活函数为 LeakyReLU（$$\alpha = 0.1$$），将查表特征解码为标量高度 $$F_\theta(x,y)$$。在单卡 GPU 上，每轮约束计算加反向传播**不到 2 秒**。
3. **四大模块化可微约束**：
   - **周期与对称性**：查表前对坐标做**三角波映射**（梯度幅值恒定为 $2/p$，不扭曲多分辨率特性）；
   - **最小特征尺寸**：在边界点沿法向 $$\mathbf{n} = \nabla F_\theta/\lvert\nabla F_\theta\rvert$$ 在 $[-d, +d]$ 内随机采样 12 个点，惩罚符号翻转并维持有向距离场（SDF）性质；
   - **曲率平滑**：直接用自动微分计算边界平均曲率 $$\kappa = \nabla \cdot (\nabla F_\theta/\lvert\nabla F_\theta\rvert)$$ 并惩罚过小曲率半径；
   - **连通性控制**：把结构连通性写成稳态热传导方程 $$-\nabla\cdot(k\nabla u)=f$$，断开的孤岛因散热受阻温度飙升而被自动惩罚。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/fig2_be.png" alt="Fig. 2b, e 优化轨迹与 Q 值调控" />
</div>

*Fig. 2b, e：上为从 Stage 1 拓扑优化（蓝线）到 Stage 2 Neuroshaper 边界精修（红线）的 FoM 跃升轨迹；下为通过纳米级边界微调，将 Q 值从 200 连续调控至 9755，严格符合 $$Q \propto \lvert H_z \rvert^2$$ 规律。*

---

## 4. 能力验证：从偶然 BIC 到高阶四极子、多波长与平面手性实测

### 4.1 斜入射偶然 BIC 与形状插值证伪（Fig. 2f–h）
传统对称保护 BIC 一旦斜入射就会剧烈频移和 $Q$ 值崩塌；本文方法在 $$10^\circ\text{–}30^\circ$$ 任意斜入射角下均能维持高 $Q$ 且波长几乎不漂移。

更漂亮的是 **Fig. 2h 的形状插值实验**：将优化出的非对称“甜甜圈”逐步插值变形为对称圆环，结果 $Q$ 值**先从 9755 跌到 1706，再回升到 49879**。这种非单调“先降后升”直接证明：两者之间隔着一道漏能势垒，本文优化出的确实是**偶然 BIC**，而非对称保护 BIC 的微扰变体。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/fig2_fgh.png" alt="Fig. 2f, g, h 斜入射偶然 BIC 与形状插值" />
</div>

*Fig. 2f–h：(f, g) 不同斜入射角下的高 Q 稳态保持；(h) 形状插值揭示偶然 BIC 与对称保护 BIC 之间的非单调过渡。*

### 4.2 纯净高阶电/磁四极子模式（Fig. 3）
只需把伴随仿真里的单偶极子换成按四极子空间对称摆放的 **4 个面内点偶极子**（4 个电偶极 $$\to$$ EQ，4 个磁偶极 $$\to$$ MQ），FoM 取 4 点场强之和，便首次在超表面平台实现了几乎不含偶极子杂波的纯净四极子激发，可直接服务于非线性光学、表面增强拉曼散射（Surface-Enhanced Raman Scattering, SERS）与偶极禁戒量子发射增强。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/fig3.png" alt="Fig. 3 纯净电四极子与磁四极子设计" />
</div>

*Fig. 3：周期 720 nm 单元的纯净电四极子（EQ，b）与磁四极子（MQ，c）逆设计及多极子散射截面分解。*

### 4.3 双波长双模式复用与加工实测（Fig. 4）
设置复合目标 $$\text{FoM} = \lvert E_x(\lambda_1) \rvert^2 + \lvert H_z(\lambda_2) \rvert^2$$，在单个 870 nm 周期单元内同时实现 $$1.30\ \mu\text{m}$$ 面内电偶极（$$p_x$$）与 $$1.365\ \mu\text{m}$$ 垂直磁偶极（$$m_z$$）。作者在熔融石英衬底上的 **150 nm 多晶硅薄膜**中用 **EBL + RIE** 加工出实物，扫描电镜（SEM）与透射谱实测高度吻合。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/fig4.png" alt="Fig. 4 双波长双模式复用与实测" />
</div>

*Fig. 4：双波长多模式非局域超表面的设计、优化轨迹、多极子分解、SEM 形貌及实测透射谱。*

### 4.4 平面手性超表面与加工实测（Fig. 5）
单层平面结构要产生强手性（圆二色性 CD），物理上要求电、磁偶极子**共线且空间/光谱重叠**。作者将硅膜加厚至 **450 nm**（打破前后辐射对称），仅在左旋圆偏振光（LCP）入射下最大化乘积 $$\text{FoM} = \lvert E_z \rvert \lvert H_z \rvert$$（用乘积强迫两者均衡共存，防止某一项归零）。仿真获得 **94% 圆二色性（CD）**，EBL + RIE 实测验证了显著的自旋选择透射。

<div style="text-align: center;">
  <img src="/assets/posts_figs/paper-reading-freeform-mode-engineered-metasurfaces/fig5.png" alt="Fig. 5 平面手性超表面设计与实测" />
</div>

*Fig. 5：平面手性超表面——仅 LCP 激发重叠 ED+MD 模式，仿真 CD = 94%，SEM 显示光滑陡直侧壁，实测线型与仿真吻合。*

---

## 5. 结构可加工性与实验误差分析

1. **两级可加工性保障**：Stage 1 靠密度滤波去噪防棋盘格；Stage 2 靠 Neuroshaper 连续水平集天然消除像素锯齿，并把**最小特征尺寸约束**与**曲率约束**直接写进惩罚项 $$L_2'(M)$$。
2. **实验线宽展宽与 CD 下降原因**：SI Sections 8 & 11 定量验证，实验使用的聚焦高斯光束带有几度发散角（模拟 $$\theta = 5^\circ$$ 斜入射即可让手性 CD 从 95% 降至 50%），叠加微纳加工偏差共同导致了实测展宽；后续可进一步引入对膨胀/腐蚀误差的鲁棒优化提升良率。

---

## 6. 思考与启发：与三维电磁场降维代理模型的互补接口

读完这两篇姊妹工作（*Nano Letters* 2026 + *npj Comput. Mater.* 2025），最令人兴奋的是**两篇文章在结尾不约而同点出的算力瓶颈，恰好与我们正在推进的“三维电磁场降维 + 毫秒级可微前向代理”形成完美互补**：

1. **算力互补（用毫秒级可微代理替代耗时 FDTD 迭代）**：本文每优化 1 个器件需要跑 150–300 轮 × 2 次全波 FDTD（即 **300–600 次全波仿真**），且局部梯度法极度依赖初值。两篇论文结尾均明确呼吁引入**高速深度代理求解器**来突破吞吐瓶颈。如果我们把毫秒级可微三维复场代理直接接上本文的几何优化框架，连“伴随仿真”都省了——靠 PyTorch 自动求导即可在秒级完成多初值全局搜索，甚至画出“远场光谱选择性 vs 近场热点强度”的帕累托前沿，再挑最优光滑候选送回 FDTD 闭环验货。
2. **近场 FoM 设计的升级范式（发挥三维场的不可替代性）**：在红外热控开关等任务中，如果只优化远场发射率差 $$\Delta\varepsilon$$，容易被质疑“用一维光谱代理也能做”。借鉴本文范式，我们可以构造**远近场联合 FoM**——不止最大化某区域的平均 $$\lvert E \rvert^2$$，还可构造模式定向探针（$$\lvert E_x \rvert^2$$、$$\lvert H_z \rvert^2$$）、场乘积手性项（$$\lvert E_z \rvert \lvert H_z \rvert$$），或压低相变材料边缘的峰值局域电场以防热击穿，抑或把目标探针放在**结构外部空气区**（解决传统传感热点憋在硅内部的痛点）。
3. **直接借用 Neuroshaper 解决逆设计“数值细针”痛点**：直接对像素网格做近场热点梯度优化极易拉出不可加工的 1 像素细针；把 *npj* 2025 的轻量架构（$L=10$ 多分辨率哈希查找表 + `[128, 64, 64]` 小 MLP 水平集 + 最小线宽/曲率惩罚 $$L_2'$$ + 亚像素平均池化）嵌入我们的可微逆设计闭环，可以同时兼顾高近场保真度与光刻可加工性。
